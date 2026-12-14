import test from "node:test";
import assert from "node:assert/strict";
import Fastify from "fastify";
import { createProtectedRoutePreHandlers } from "../src/protected-route.mjs";

const projectRows = new Map([
  ["project-a", { sponsor_organization_id: "org-a" }],
  ["project-b", { sponsor_organization_id: "org-b" }]
]);

async function buildApp({ query = async (_sql, [projectId]) => ({ rows: projectRows.has(projectId) ? [projectRows.get(projectId)] : [] }), actionAllowed = true } = {}) {
  const app = Fastify({ logger: false });
  app.decorateRequest("principal", null);

  // Test-only identity fixture. Production authentication is supplied by the
  // server-wide OIDC authentication hook and must never trust these headers.
  app.addHook("onRequest", async (request) => {
    const role = request.headers["x-test-role"];
    const organizationId = request.headers["x-test-organization"] || "org-a";
    request.principal = {
      userId: "test-user",
      organizationId,
      roles: typeof role === "string" ? [role] : []
    };
  });

  const actionGuard = async (_request, reply) => {
    if (!actionAllowed) {
      return reply.code(403).send({ error: "action_denied" });
    }
  };

  const preHandler = createProtectedRoutePreHandlers({
    allowedRoles: ["PROJECT_READER"],
    scope: { type: "project", paramName: "projectId" },
    pool: { query },
    actionGuard
  });

  app.get("/v1/projects/:projectId", { preHandler }, async (request) => ({
    project_id: request.params.projectId,
    organization_id: request.principal.organizationId
  }));

  return app;
}

test("HTTP integration permits an authorized role within the database-owned project organization", async (t) => {
  const app = await buildApp();
  t.after(() => app.close());
  const response = await app.inject({
    method: "GET",
    url: "/v1/projects/project-a",
    headers: { "x-test-role": "PROJECT_READER", "x-test-organization": "org-a" }
  });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), { project_id: "project-a", organization_id: "org-a" });
});

test("HTTP integration rejects a missing role before project access", async (t) => {
  let queried = false;
  const app = await buildApp({
    query: async (...args) => {
      queried = true;
      return projectRows.get(args[1][0]) ? { rows: [projectRows.get(args[1][0])] } : { rows: [] };
    }
  });
  t.after(() => app.close());
  const response = await app.inject({ method: "GET", url: "/v1/projects/project-a" });
  assert.equal(response.statusCode, 403);
  assert.equal(response.json().error, "access_denied");
  assert.equal(queried, false);
});

test("HTTP integration rejects cross-organization project access", async (t) => {
  const app = await buildApp();
  t.after(() => app.close());
  const response = await app.inject({
    method: "GET",
    url: "/v1/projects/project-b",
    headers: { "x-test-role": "PROJECT_READER", "x-test-organization": "org-a" }
  });
  assert.equal(response.statusCode, 403);
  assert.equal(response.json().error, "access_denied");
});

test("HTTP integration returns not found for an unknown project", async (t) => {
  const app = await buildApp();
  t.after(() => app.close());
  const response = await app.inject({
    method: "GET",
    url: "/v1/projects/unknown",
    headers: { "x-test-role": "PROJECT_READER" }
  });
  assert.equal(response.statusCode, 404);
  assert.equal(response.json().error, "not_found");
});

test("HTTP integration fails closed when the authorization database is unavailable", async (t) => {
  const app = await buildApp({ query: async () => { throw new Error("database unavailable"); } });
  t.after(() => app.close());
  const response = await app.inject({
    method: "GET",
    url: "/v1/projects/project-a",
    headers: { "x-test-role": "PROJECT_READER" }
  });
  assert.equal(response.statusCode, 503);
  assert.equal(response.json().error, "authorization_store_unavailable");
});

test("HTTP integration enforces action-specific policy after role and project scope", async (t) => {
  const app = await buildApp({ actionAllowed: false });
  t.after(() => app.close());
  const response = await app.inject({
    method: "GET",
    url: "/v1/projects/project-a",
    headers: { "x-test-role": "PROJECT_READER" }
  });
  assert.equal(response.statusCode, 403);
  assert.equal(response.json().error, "action_denied");
});
