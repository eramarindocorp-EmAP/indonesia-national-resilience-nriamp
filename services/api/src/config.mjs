const REQUIRED = ["DATABASE_URL", "OIDC_ISSUER", "OIDC_AUDIENCE", "OIDC_JWKS_URL"];

export function loadConfig(env = process.env) {
  const missing = REQUIRED.filter((key) => !env[key] || !String(env[key]).trim());
  if (missing.length) {
    throw new Error("Missing required environment variables: " + missing.join(", "));
  }

  const issuer = new URL(env.OIDC_ISSUER);
  const jwksUrl = new URL(env.OIDC_JWKS_URL);
  const databaseUrl = new URL(env.DATABASE_URL);
  if (issuer.protocol !== "https:" || jwksUrl.protocol !== "https:") {
    throw new Error("OIDC issuer and JWKS endpoints must use HTTPS");
  }
  if (!["postgres:", "postgresql:"].includes(databaseUrl.protocol)) {
    throw new Error("DATABASE_URL must use PostgreSQL");
  }

  const port = Number(env.PORT ?? 8080);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port");
  }

  const nodeEnv = env.NODE_ENV ?? "development";
  const databaseSsl = env.DATABASE_SSL !== "false";
  if (nodeEnv === "production" && !databaseSsl) {
    throw new Error("DATABASE_SSL=false is not permitted in production");
  }

  return Object.freeze({
    databaseUrl: env.DATABASE_URL,
    databaseSsl,
    oidcIssuer: issuer.toString().replace(/\/$/, ""),
    oidcAudience: env.OIDC_AUDIENCE,
    oidcJwksUrl: jwksUrl.toString(),
    host: env.HOST ?? "0.0.0.0",
    port,
    logLevel: env.LOG_LEVEL ?? "info",
    nodeEnv
  });
}
