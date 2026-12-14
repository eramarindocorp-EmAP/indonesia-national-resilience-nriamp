/**
 * Authentication hook factory. Token verification and identity storage are injected
 * so every failure path can be tested without a live identity provider.
 */
export function createAuthenticationHook({ verifyToken, pool, issuer }) {
  if (typeof verifyToken !== "function" || !pool || typeof pool.query !== "function" || !issuer) {
    throw new TypeError("verifyToken, pool.query, and issuer are required");
  }

  return async function authenticate(request, reply) {
    if (request.url?.startsWith("/health/")) return;
    const header = request.headers?.authorization;
    if (typeof header !== "string" || !header.startsWith("Bearer ") || !header.slice(7).trim()) {
      return reply.code(401).send({ error: "unauthorized", message: "Bearer token required" });
    }

    let payload;
    try {
      payload = await verifyToken(header.slice(7).trim());
    } catch {
      request.log?.warn?.({ requestId: request.id }, "Authentication token rejected");
      return reply.code(401).send({ error: "invalid_token", message: "Token validation failed" });
    }

    if (typeof payload?.sub !== "string" || !payload.sub) {
      return reply.code(401).send({ error: "invalid_token", message: "Token subject is required" });
    }

    let result;
    try {
      result = await pool.query(
        `SELECT u.user_id, u.organization_id, u.display_name, u.email, u.account_status,
                COALESCE(array_agg(r.role_code) FILTER (WHERE r.role_code IS NOT NULL), '{}') AS roles
           FROM nriamp.users u
           LEFT JOIN nriamp.user_roles ur
             ON ur.user_id = u.user_id
            AND (ur.expires_at IS NULL OR ur.expires_at > now())
           LEFT JOIN nriamp.roles r ON r.role_id = ur.role_id
          WHERE u.identity_issuer = $1 AND u.identity_subject = $2
          GROUP BY u.user_id`,
        [issuer, payload.sub]
      );
    } catch (error) {
      request.log?.error?.({ err: error, requestId: request.id }, "Identity account lookup failed");
      return reply.code(503).send({ error: "identity_store_unavailable", message: "Identity service temporarily unavailable" });
    }

    const user = result.rows?.[0];
    if (!user || user.account_status !== "active") {
      return reply.code(403).send({ error: "access_denied", message: "Account is not active or provisioned" });
    }

    request.principal = Object.freeze({
      userId: user.user_id,
      organizationId: user.organization_id,
      displayName: user.display_name,
      email: user.email,
      roles: user.roles
    });
  };
}
