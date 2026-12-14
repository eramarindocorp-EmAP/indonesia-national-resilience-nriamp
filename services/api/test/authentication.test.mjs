import test from "node:test";
import assert from "node:assert/strict";
import { createAuthenticationHook } from "../src/authentication.mjs";

const issuer = "https://identity.example.org";
function harness({ verifyToken = async () => ({ sub: "subject-1" }), query = async () => ({ rows: [] }) } = {}) {
  const pool = { query };
  const request = {
    url: "/v1/me",
    id: "request-1",
    headers: { authorization: "Bearer signed-token" },
    log: { warn() {}, error() {} }
  };
  const reply = {
    statusCode: 200,
    payload: null,
    code(status) { this.statusCode = status; return this; },
    send(payload) { this.payload = payload; return payload; }
  };
  return { hook: createAuthenticationHook({ verifyToken, pool, issuer }), request, reply, pool };
}

test("rejects missing bearer credentials with 401", async () => {
  const h = harness();
  h.request.headers = {};
  await h.hook(h.request, h.reply);
  assert.equal(h.reply.statusCode, 401);
  assert.equal(h.reply.payload.error, "unauthorized");
});

test("rejects invalid JWT with 401 without querying identity storage", async () => {
  let queried = false;
  const h = harness({ verifyToken: async () => { throw new Error("bad signature"); }, query: async () => { queried = true; } });
  await h.hook(h.request, h.reply);
  assert.equal(h.reply.statusCode, 401);
  assert.equal(queried, false);
});

test("rejects a token without subject with 401", async () => {
  const h = harness({ verifyToken: async () => ({}) });
  await h.hook(h.request, h.reply);
  assert.equal(h.reply.statusCode, 401);
});

test("returns 503 when identity storage is unavailable", async () => {
  const h = harness({ query: async () => { throw new Error("database offline"); } });
  await h.hook(h.request, h.reply);
  assert.equal(h.reply.statusCode, 503);
  assert.equal(h.reply.payload.error, "identity_store_unavailable");
});

test("denies missing or inactive local accounts with 403", async () => {
  for (const rows of [[], [{ account_status: "suspended" }]]) {
    const h = harness({ query: async () => ({ rows }) });
    await h.hook(h.request, h.reply);
    assert.equal(h.reply.statusCode, 403);
  }
});

test("attaches a frozen principal with database-derived roles for active accounts", async () => {
  const row = {
    user_id: "user-7", organization_id: "org-2", display_name: "Reviewer",
    email: "reviewer@example.org", account_status: "active", roles: ["PROJECT_REVIEWER"]
  };
  let queryArgs;
  const h = harness({ query: async (_sql, args) => { queryArgs = args; return { rows: [row] }; } });
  await h.hook(h.request, h.reply);
  assert.deepEqual(queryArgs, [issuer, "subject-1"]);
  assert.equal(h.request.principal.userId, "user-7");
  assert.deepEqual(h.request.principal.roles, ["PROJECT_REVIEWER"]);
  assert.equal(Object.isFrozen(h.request.principal), true);
});

test("health endpoints bypass authentication", async () => {
  const h = harness({ verifyToken: async () => { throw new Error("must not run"); } });
  h.request.url = "/health/live";
  h.request.headers = {};
  await h.hook(h.request, h.reply);
  assert.equal(h.reply.statusCode, 200);
});
