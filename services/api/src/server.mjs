import Fastify from "fastify";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import pg from "pg";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { loadConfig } from "./config.mjs";

const { Pool } = pg;
const config = loadConfig();

const app = Fastify({
  logger: {
    level: config.logLevel,
    redact: ["req.headers.authorization", "req.headers.cookie"]
  },
  trustProxy: false,
  bodyLimit: 1024 * 1024,
  requestIdHeader: "x-request-id",
  genReqId: () => crypto.randomUUID()
});

await app.register(helmet, { global: true });
await app.register(rateLimit, {
  global: true,
  max: 120,
  timeWindow: "1 minute",
  errorResponseBuilder: () => ({
    error: "rate_limit_exceeded",
    message: "Request limit exceeded"
  })
});

const pool = new Pool({
  connectionString: config.databaseUrl,
  ssl: config.databaseSsl ? { rejectUnauthorized: true } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  application_name: "nriamp-api"
});
const jwks = createRemoteJWKSet(new URL(config.oidcJwksUrl));

app.decorateRequest("principal", null);

app.get("/health/live", async () => ({ status: "ok" }));

app.get("/health/ready", async (_request, reply) => {
  try {
    await pool.query("SELECT 1");
    return { status: "ready", dependencies: { database: "available" } };
  } catch {
    reply.code(503);
    return { status: "not_ready", dependencies: { database: "unavailable" } };
  }
});

app.addHook("preHandler", async (request, reply) => {
  if (request.url.startsWith("/health/")) return;
  const header = request.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return reply.code(401).send({ error: "unauthorized", message: "Bearer token required" });
  }

  const token = header.slice("Bearer ".length).trim();
  let payload;
  try {
    ({ payload } = await jwtVerify(token, jwks, {
      issuer: config.oidcIssuer,
      audience: config.oidcAudience,
      algorithms: ["RS256", "ES256"]
    }));
  } catch {
    request.log.warn({ requestId: request.id }, "Authentication token rejected");
    return reply.code(401).send({ error: "invalid_token", message: "Token validation failed" });
  }

  if (typeof payload.sub !== "string" || !payload.sub) {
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
      [config.oidcIssuer, payload.sub]
    );
  } catch (error) {
    request.log.error({ err: error, requestId: request.id }, "Identity account lookup failed");
    return reply.code(503).send({ error: "identity_store_unavailable", message: "Identity service temporarily unavailable" });
  }

  const user = result.rows[0];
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
});

app.get("/v1/me", async (request) => ({
  user_id: request.principal.userId,
  organization_id: request.principal.organizationId,
  display_name: request.principal.displayName,
  email: request.principal.email,
  roles: request.principal.roles
}));

app.setNotFoundHandler((_request, reply) => {
  reply.code(404).send({ error: "not_found", message: "Route not found" });
});

app.setErrorHandler((error, request, reply) => {
  request.log.error({ err: error }, "Unhandled API error");
  reply.code(500).send({ error: "internal_error", message: "An unexpected error occurred" });
});

const shutdown = async (signal) => {
  app.log.info({ signal }, "Shutting down NRIAMP API");
  try {
    await app.close();
    await pool.end();
    process.exit(0);
  } catch (error) {
    app.log.error({ err: error }, "Graceful shutdown failed");
    process.exit(1);
  }
};
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

try {
  await app.listen({ host: config.host, port: config.port });
} catch (error) {
  app.log.error({ err: error }, "API startup failed");
  await pool.end();
  process.exit(1);
}
