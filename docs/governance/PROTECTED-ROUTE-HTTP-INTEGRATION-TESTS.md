# Protected Route HTTP Integration Test Notes

## Added coverage

The API test suite now includes `services/api/test/protected-route.integration.test.mjs`. It registers a real Fastify route with the protected-route preHandler chain and exercises it through Fastify's in-process HTTP injection interface.

The tests cover:
- authorized request: 200;
- missing required role: 403, and project-scope lookup is not reached;
- cross-organization project access: 403;
- unknown project: 404;
- authorization database outage: 503;
- action-specific policy denial after role and project scope: 403.

## Test-only identity fixture warning

The integration fixture uses `x-test-role` and `x-test-organization` headers solely to construct a deterministic test principal. These headers are not accepted as production credentials and must never be wired into the deployed API. Production requests must continue to obtain the principal exclusively from the server-wide OIDC authentication hook and database-backed identity lookup.

## Validation

Run from `services/api`:

```sh
npm test
npm run check
```

The workflow also runs the repository's portfolio/schema validation and disposable PostgreSQL migration checks. Passing this suite is evidence for the tested route composition only; it is not a substitute for full route-by-route authorization integration, independent security review, legal approval, production infrastructure validation, or release authorization.
