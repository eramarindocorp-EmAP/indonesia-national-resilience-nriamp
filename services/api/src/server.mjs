import Fastify from "fastify";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import pg from "pg";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { loadConfig } from "./config.mjs";
import { createAuthenticationHook } from "./authentication.mjs";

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

app.addHook("preHandler", createAuthenticationHook({
  issuer: config.oidcIssuer,
  pool,
  verifyToken: async (token) => {
    const { payload } = await jwtVerify(token, jwks, {
      issuer: config.oidcIssuer,
      audience: config.oidcAudience,
      algorithms: ["RS256", "ES256"]
    });
    return payload;
  }
}));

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
