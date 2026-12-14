import test from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config.mjs";

const valid = {
  DATABASE_URL: "postgresql://user:pass@localhost:5432/nriamp",
  OIDC_ISSUER: "https://id.example.org/",
  OIDC_AUDIENCE: "nriamp-api",
  OIDC_JWKS_URL: "https://id.example.org/.well-known/jwks.json"
};

test("loads validated configuration and normalizes issuer", () => {
  const config = loadConfig(valid);
  assert.equal(config.oidcIssuer, "https://id.example.org");
  assert.equal(config.port, 8080);
  assert.equal(config.databaseSsl, true);
});

test("rejects missing required environment values", () => {
  assert.throws(() => loadConfig({}), /Missing required environment variables/);
});

test("rejects non-HTTPS identity endpoints", () => {
  assert.throws(() => loadConfig({ ...valid, OIDC_ISSUER: "http://id.example.org" }), /must use HTTPS/);
});

test("rejects non-PostgreSQL database URLs", () => {
  assert.throws(() => loadConfig({ ...valid, DATABASE_URL: "mysql://localhost/db" }), /must use PostgreSQL/);
});

test("rejects invalid port values", () => {
  assert.throws(() => loadConfig({ ...valid, PORT: "70000" }), /valid TCP port/);
});

test("rejects disabling database TLS in production", () => {
  assert.throws(
    () => loadConfig({ ...valid, NODE_ENV: "production", DATABASE_SSL: "false" }),
    /not permitted in production/
  );
});
