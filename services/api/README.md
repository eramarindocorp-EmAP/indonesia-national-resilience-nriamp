# NRIAMP API service foundation

Node.js 20+ / Fastify service with:
- liveness and database-readiness endpoints;
- OIDC JWT verification using an explicit issuer, audience, and JWKS URL;
- account provisioning checks against `nriamp.users`;
- database-derived role loading;
- request rate limiting, security headers, redacted authorization logs, and graceful shutdown.

## Local setup
1. Provision an isolated PostgreSQL database.
2. Apply `database/migrations/001_nriamp_core_schema.sql`.
3. Create an application user and assign approved role records through a controlled administrative process.
4. Copy `.env.example` values into a local, untracked environment or secret manager.
5. Set the OIDC values from the approved provider's discovery document; do not guess issuer, audience, or JWKS URLs.
6. Run `npm ci`, `npm run check`, and `npm start`.

## Endpoints
- `GET /health/live`: process liveness; no authentication.
- `GET /health/ready`: database readiness; no authentication.
- `GET /v1/me`: authenticated user profile and database-assigned roles.

## Security boundary
This service deliberately exposes no project, finance, procurement, approval, or asset mutation endpoints yet. Those endpoints must not be enabled until project/organization scope rules, segregation of duties, and authorization tests are implemented and independently reviewed.

The API does not trust identity headers supplied by a reverse proxy. It validates signed bearer JWTs directly against the configured OIDC JWKS endpoint. Use HTTPS end-to-end, a secrets manager, a restricted database role, network allowlists, monitoring, backup/restore, and an approved operational owner in deployment.

No production credentials, personal data, or confidential program data may be committed to this repository.
