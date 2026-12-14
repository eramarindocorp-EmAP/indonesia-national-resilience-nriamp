import {
  createRoleGuard,
  createOrganizationScopeGuard,
  createProjectScopeGuard
} from "./authorization.mjs";

/**
 * Build the mandatory route-level authorization chain for a domain endpoint.
 * Authentication remains the server-wide preHandler. This helper then enforces
 * role -> resource scope -> action policy, in that order.
 *
 * No role codes are supplied by default. Callers must pass an explicit,
 * governance-approved non-empty role allow-list and a resource scope.
 */
export function createProtectedRoutePreHandlers({
  allowedRoles,
  scope,
  pool,
  actionGuard
} = {}) {
  if (!Array.isArray(allowedRoles) || allowedRoles.length === 0 ||
      allowedRoles.some((role) => typeof role !== "string" || !role.trim())) {
    throw new TypeError("A non-empty allow-list of approved role codes is required");
  }
  if (!scope || !["organization", "project"].includes(scope.type)) {
    throw new TypeError("An explicit organization or project scope is required");
  }
  if (typeof actionGuard !== "function") {
    throw new TypeError("An action-specific policy guard is required");
  }

  const roleGuard = createRoleGuard({ allowedRoles });
  const scopeGuard = scope.type === "project"
    ? createProjectScopeGuard({
        pool,
        paramName: scope.paramName ?? "projectId",
        crossOrganizationRoles: scope.crossOrganizationRoles ?? []
      })
    : createOrganizationScopeGuard({
        paramName: scope.paramName ?? "organizationId",
        crossOrganizationRoles: scope.crossOrganizationRoles ?? []
      });

  return Object.freeze([roleGuard, scopeGuard, actionGuard]);
}
