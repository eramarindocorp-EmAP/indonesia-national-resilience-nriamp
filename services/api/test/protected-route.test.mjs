import test from "node:test";
import assert from "node:assert/strict";
import { createProtectedRoutePreHandlers } from "../src/protected-route.mjs";

function replyHarness() {
  return {
    statusCode: 200,
    payload: null,
    code(status) { this.statusCode = status; return this; },
    send(payload) { this.payload = payload; return payload; }
  };
}

const principal = { userId: "u-1", organizationId: "org-a", roles: ["APPROVED_READER"] };

test("requires an explicit non-empty approved role allow-list", () => {
  const actionGuard = async () => {};
  for (const allowedRoles of [undefined, [], [""], [null]]) {
    assert.throws(
      () => createProtectedRoutePreHandlers({
        allowedRoles,
        scope: { type: "organization" },
        actionGuard
      }),
      /non-empty allow-list/
    );
  }
});

test("requires an explicit resource scope and action-specific guard", () => {
  assert.throws(
    () => createProtectedRoutePreHandlers({ allowedRoles: ["APPROVED_READER"], actionGuard: async () => {} }),
    /explicit organization or project scope/
  );
  assert.throws(
    () => createProtectedRoutePreHandlers({ allowedRoles: ["APPROVED_READER"], scope: { type: "organization" } }),
    /action-specific policy guard/
  );
});

test("composes role, organization scope, and action policy in required order", async () => {
  const order = [];
  const actionGuard = async () => { order.push("action"); };
  const guards = createProtectedRoutePreHandlers({
    allowedRoles: ["APPROVED_READER"],
    scope: { type: "organization", paramName: "organizationId" },
    actionGuard
  });
  assert.equal(guards.length, 3);

  const reply = replyHarness();
  const request = { principal, params: { organizationId: "org-a" } };
  for (const guard of guards) await guard(request, reply);
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(order, ["action"]);
});

test("role denial stops before resource and action policy", async () => {
  let actionCalled = false;
  const guards = createProtectedRoutePreHandlers({
    allowedRoles: ["APPROVED_ADMIN"],
    scope: { type: "organization" },
    actionGuard: async () => { actionCalled = true; }
  });
  const reply = replyHarness();
  await guards[0]({ principal, params: { organizationId: "org-a" } }, reply);
  assert.equal(reply.statusCode, 403);
  assert.equal(actionCalled, false);
});

test("project scope is database-resolved before action policy", async () => {
  const order = [];
  const pool = {
    query: async (_sql, args) => {
      order.push("project-scope");
      assert.deepEqual(args, ["project-1"]);
      return { rows: [{ sponsor_organization_id: "org-a" }] };
    }
  };
  const guards = createProtectedRoutePreHandlers({
    allowedRoles: ["APPROVED_READER"],
    scope: { type: "project" },
    pool,
    actionGuard: async () => { order.push("action"); }
  });
  const reply = replyHarness();
  const request = { principal, params: { projectId: "project-1" } };
  for (const guard of guards) await guard(request, reply);
  assert.equal(reply.statusCode, 200);
  assert.deepEqual(order, ["project-scope", "action"]);
});

test("invalid scope types fail at route registration time", () => {
  assert.throws(
    () => createProtectedRoutePreHandlers({
      allowedRoles: ["APPROVED_READER"],
      scope: { type: "client-supplied" },
      actionGuard: async () => {}
    }),
    /explicit organization or project scope/
  );
});
