/**
 * Fail-closed authorization primitives and reusable Fastify pre-handler guards.
 * Authentication alone is never sufficient to authorize a domain operation.
 */
export function hasAnyRole(principal, allowedRoles) {
  if (!principal || !Array.isArray(principal.roles) || !Array.isArray(allowedRoles)) return false;
  return allowedRoles.some((role) => principal.roles.includes(role));
}

export function isWithinOrganization(principal, organizationId) {
  return Boolean(
    principal &&
    typeof principal.organizationId === "string" &&
    typeof organizationId === "string" &&
    principal.organizationId === organizationId
  );
}

export function canAccessOrganization(principal, organizationId, crossOrganizationRoles = []) {
  if (!principal || !organizationId) return false;
  return isWithinOrganization(principal, organizationId) ||
    hasAnyRole(principal, crossOrganizationRoles);
}

/** Require at least one explicitly configured role. Empty policies deny everyone. */
export function createRoleGuard({ allowedRoles = [] } = {}) {
  return async function requireRole(request, reply) {
    if (!hasAnyRole(request.principal, allowedRoles)) {
      return reply.code(403).send({ error: "access_denied", message: "Required role not assigned" });
    }
  };
}

/** Enforce exact organization scope using the authenticated principal and route parameter. */
export function createOrganizationScopeGuard({
  paramName = "organizationId",
  crossOrganizationRoles = []
} = {}) {
  return async function requireOrganizationScope(request, reply) {
    const organizationId = request.params?.[paramName];
    if (!canAccessOrganization(request.principal, organizationId, crossOrganizationRoles)) {
      return reply.code(403).send({ error: "access_denied", message: "Organization scope denied" });
    }
  };
}

/**
 * Resolve project ownership/sponsorship from the database, never from request body.
 * Cross-organization exceptions must be explicit role codes approved by governance.
 */
export function createProjectScopeGuard({
  pool,
  paramName = "projectId",
  crossOrganizationRoles = []
} = {}) {
  if (!pool || typeof pool.query !== "function") {
    throw new TypeError("pool.query is required for project scope enforcement");
  }

  return async function requireProjectScope(request, reply) {
    const projectId = request.params?.[paramName];
    if (typeof projectId !== "string" || !projectId.trim()) {
      return reply.code(400).send({ error: "invalid_request", message: "Project identifier required" });
    }

    let result;
    try {
      result = await pool.query(
        "SELECT sponsor_organization_id FROM nriamp.projects WHERE project_id = $1",
        [projectId]
      );
    } catch (error) {
      request.log?.error?.({ err: error, requestId: request.id }, "Project scope lookup failed");
      return reply.code(503).send({ error: "authorization_store_unavailable", message: "Authorization service temporarily unavailable" });
    }

    const project = result.rows?.[0];
    if (!project) {
      return reply.code(404).send({ error: "not_found", message: "Project not found" });
    }
    if (!canAccessOrganization(request.principal, project.sponsor_organization_id, crossOrganizationRoles)) {
      return reply.code(403).send({ error: "access_denied", message: "Project scope denied" });
    }
  };
}
