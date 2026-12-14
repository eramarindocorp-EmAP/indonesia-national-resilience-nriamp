import test from "node:test";
import assert from "node:assert/strict";
import {
  hasAnyRole,
  isWithinOrganization,
  canAccessOrganization,
  createRoleGuard,
  createOrganizationScopeGuard,
  createProjectScopeGuard
} from "../src/authorization.mjs";

const principal = Object.freeze({
  userId: "user-1",
  organizationId: "org-a",
  roles: ["PROJECT_REVIEWER"]
});

function replyHarness() {
  return {
    statusCode: 200,
    payload: null,
    code(status) { this.statusCode = status; return this; },
    send(payload) { this.payload = payload; return payload; }
  };
}

test("role check allows a matching assigned role", () => {
  assert.equal(hasAnyRole(principal, ["PROJECT_REVIEWER"]), true);
});

test("role check denies absent roles, empty policy, and malformed principals", () => {
  assert.equal(hasAnyRole(principal, ["FINANCE_APPROVER"]), false);
  assert.equal(hasAnyRole(principal, []), false);
  assert.equal(hasAnyRole(null, ["PLATFORM_ADMIN"]), false);
});

test("organization scope is exact and fail-closed", () => {
  assert.equal(isWithinOrganization(principal, "org-a"), true);
  assert.equal(isWithinOrganization(principal, "org-b"), false);
  assert.equal(isWithinOrganization(null, "org-a"), false);
});

test("cross-organization access requires an explicitly assigned elevated role", () => {
  assert.equal(canAccessOrganization(principal, "org-b"), false);
  const admin = { ...principal, roles: ["PLATFORM_ADMIN"] };
  assert.equal(canAccessOrganization(admin, "org-b", ["PLATFORM_ADMIN"]), true);
});

test("role guard rejects principals without an explicitly allowed role", async () => {
  const reply = replyHarness();
  await createRoleGuard({ allowedRoles: ["FINANCE_APPROVER"] })({ principal, params: {} }, reply);
  assert.equal(reply.statusCode, 403);
  assert.equal(reply.payload.error, "access_denied");
});

test("empty role policy denies by default", async () => {
  const reply = replyHarness();
  await createRoleGuard()({ principal, params: {} }, reply);
  assert.equal(reply.statusCode, 403);
});

test("organization guard permits same organization and rejects another organization", async () => {
  const guard = createOrganizationScopeGuard();
  const allowedReply = replyHarness();
  await guard({ principal, params: { organizationId: "org-a" } }, allowedReply);
  assert.equal(allowedReply.statusCode, 200);

  const deniedReply = replyHarness();
  await guard({ principal, params: { organizationId: "org-b" } }, deniedReply);
  assert.equal(deniedReply.statusCode, 403);
});

test("organization guard allows cross-organization access only for configured roles", async () => {
  const admin = { ...principal, roles: ["PLATFORM_ADMIN"] };
  const reply = replyHarness();
  await createOrganizationScopeGuard({ crossOrganizationRoles: ["PLATFORM_ADMIN"] })(
    { principal: admin, params: { organizationId: "org-b" } }, reply
  );
  assert.equal(reply.statusCode, 200);
});

test("project guard resolves scope from database using a parameterized query", async () => {
  let args;
  const pool = { query: async (_sql, values) => { args = values; return { rows: [{ sponsor_organization_id: "org-a" }] }; } };
  const reply = replyHarness();
  await createProjectScopeGuard({ pool })({ principal, params: { projectId: "project-1" } }, reply);
  assert.deepEqual(args, ["project-1"]);
  assert.equal(reply.statusCode, 200);
});

test("project guard denies cross-organization access and returns 404 for unknown projects", async () => {
  const denied = replyHarness();
  await createProjectScopeGuard({ pool: { query: async () => ({ rows: [{ sponsor_organization_id: "org-b" }] }) } })(
    { principal, params: { projectId: "project-2" } }, denied
  );
  assert.equal(denied.statusCode, 403);

  const missing = replyHarness();
  await createProjectScopeGuard({ pool: { query: async () => ({ rows: [] }) } })(
    { principal, params: { projectId: "unknown" } }, missing
  );
  assert.equal(missing.statusCode, 404);
});

test("project guard fails closed when the authorization store is unavailable", async () => {
  const reply = replyHarness();
  const request = { principal, params: { projectId: "project-3" }, log: { error() {} }, id: "req-3" };
  await createProjectScopeGuard({ pool: { query: async () => { throw new Error("db offline"); } } })(request, reply);
  assert.equal(reply.statusCode, 503);
});

test("project guard rejects missing project identifier", async () => {
  const reply = replyHarness();
  await createProjectScopeGuard({ pool: { query: async () => ({ rows: [] }) } })(
    { principal, params: {} }, reply
  );
  assert.equal(reply.statusCode, 400);
});
