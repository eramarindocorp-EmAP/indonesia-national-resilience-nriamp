# NRIAMP API Authorization Baseline

## Current implementation boundary
The API verifies OIDC JWT signatures and issuer/audience, resolves an active local account, and loads roles from PostgreSQL. Authentication logic is isolated in `services/api/src/authentication.mjs` so missing credentials, invalid tokens, missing subjects, identity-store outages, inactive accounts, and active-account principal construction can be tested independently.

The authorization module now provides:
- `createRoleGuard`: explicit allow-list of role codes; an empty or missing policy denies all.
- `createOrganizationScopeGuard`: exact organization match against the authenticated principal, with optional explicit cross-organization role exceptions.
- `createProjectScopeGuard`: loads the project's sponsor organization from PostgreSQL using a parameterized query, then enforces organization scope. It returns 404 for unknown projects and 503 when the authorization store is unavailable.

These are reusable route pre-handler guards. They are not automatically applied to future routes: every protected route must register the relevant guards in the correct order and add action-specific permission checks.

## Required policy for each protected route
1. Authenticate the bearer token and resolve the local active account.
2. Deny by default; list the minimum allowed role codes for the action.
3. Enforce organization scope on every resource read and write.
4. Enforce project scope from database-owned relationships, not client-supplied organization identifiers.
5. Permit cross-organization access only for explicitly designated oversight roles and documented purposes approved by governance.
6. Validate lifecycle transitions on the server; never trust client-supplied approval or gate status.
7. Record security-relevant denials and successful mutations in the append-only audit stream.
8. Apply segregation of duties to submission, review, approval, and payment authorization.

## Minimum negative test matrix
- Missing or invalid token: 401.
- Valid token without a provisioned active account: 403.
- Database/identity-store outage: 503, not 401.
- Authenticated user without the required role: 403.
- Empty role policy: 403.
- Same role but wrong organization: 403.
- Project belonging to another organization: 403.
- Unknown project: 404.
- Project scope database outage: 503.
- Cross-organization access without an explicitly granted oversight role: 403.
- Expired role grant: role is not effective.
- Attempted self-approval or incompatible duties: denied.
- Invalid lifecycle transition: 409 or 422, with no state mutation.

## Release requirements
Before enabling domain routes, add integration tests against an isolated PostgreSQL instance for each policy and negative case. Ensure every route composes authentication, role, organization/project scope, and action-specific policy checks. Obtain independent security review of the actual route implementation. Role codes, cross-organization exceptions, and segregation rules require formal governance approval; this document does not itself grant authority.
