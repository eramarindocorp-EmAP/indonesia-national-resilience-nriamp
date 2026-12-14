# Protected Route Integration Guide

**Status:** Engineering implementation baseline.  
**Scope:** Fastify route registration only. This guide does not approve role codes or authorize production release.

## 1. Purpose

The API has reusable authorization guards. This helper makes the expected route-level composition explicit and rejects incomplete policy at registration time:

1. a non-empty role allow-list;
2. an explicit organization or database-resolved project scope;
3. an action-specific policy guard.

The server-wide authentication hook must remain registered before protected routes. It resolves the active local account and attaches the database-derived principal.

## 2. Usage pattern

Import `createProtectedRoutePreHandlers` from `services/api/src/protected-route.mjs` and pass the returned array as the route's `preHandler`:

```js
import { createProtectedRoutePreHandlers } from "./protected-route.mjs";

const preHandler = createProtectedRoutePreHandlers({
  // Populate only with role codes formally approved in the permission catalogue.
  allowedRoles: approvedPermissionPolicy.projectReadRoles,
  scope: { type: "project", paramName: "projectId" },
  pool,
  // This must enforce action-specific rules, field allow-lists, and lifecycle policy.
  actionGuard: enforceProjectReadPolicy
});

app.get("/api/v1/projects/:projectId", { preHandler }, readProjectHandler);
```

For organization-scoped endpoints, use `scope: { type: "organization", paramName: "organizationId" }` and do not pass a project scope pool unless another component needs it.

## 3. Fail-closed registration behavior

The helper throws during route registration when:
- role policy is missing, empty, or contains invalid entries;
- scope is missing or not organization/project;
- action-specific policy guard is missing;
- project scope is selected without a valid query-capable pool (rejected by the underlying project guard).

Runtime guards retain their existing semantics: role denial is 403; organization/project scope mismatch is 403; unknown project is 404; authorization-store outage is 503.

## 4. Test coverage added

`services/api/test/protected-route.test.mjs` covers:
- missing/empty/malformed role allow-lists;
- missing/invalid resource scope;
- missing action guard;
- role/scope/action composition;
- role denial before action policy;
- project ownership lookup from a parameterized database query;
- invalid scope type.

The complete API test command remains `npm test` from `services/api`.

## 5. Explicit limitations

This helper is not a global enforcement mechanism. A route can still be insecure if a developer bypasses it and registers a handler directly. All domain route additions must:
- use this helper or an independently reviewed equivalent;
- have route-level positive and negative integration tests;
- use governance-approved permission codes and scope rules;
- enforce database filters on list endpoints, not only detail endpoints;
- prevent caller-controlled owner, reviewer, approval, and audit-actor fields;
- undergo independent security review before release.

No project/program/region/financial/procurement domain routes are enabled by this change. No role codes are invented. No production deployment is authorized.
