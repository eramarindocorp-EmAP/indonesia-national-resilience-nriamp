# NRIAMP API Route Authorization and Release Control Matrix

**Status:** Proposed engineering control baseline — not an approval to deploy or expose domain APIs.  
**Applies to:** Draft API contract and future Fastify domain routes.  
**Authority:** Role codes, cross-organization exceptions, approval limits, and operational delegations require separate documented approval.

## 1. Current boundary

The API currently exposes health endpoints and authenticated `/v1/me`. The draft OpenAPI contract describes program, region, project, and gate-submission operations, but those domain routes are not implemented. Reusable role, organization-scope, and database-resolved project-scope guards exist; they are not automatically attached to future routes.

**Default rule:** no domain route may be enabled until its authorization policy is explicit, tested at route level, and independently reviewed. A successful CI run against a disposable database is not production authorization evidence.

## 2. Route-to-control matrix

| Contract operation | Data sensitivity / impact | Minimum control composition | Additional server-side control | Release state |
|---|---|---|---|---|
| `GET /health/live` | Operational, non-sensitive | No user authentication; return only process liveness | No dependency or configuration details | Existing; keep minimal |
| `GET /health/ready` | Operational, non-sensitive | No user authentication; expose only coarse readiness | Do not return hostnames, SQL errors, secrets, or topology | Existing; verify exposure policy |
| `GET /v1/me` | Personal/account data | Authentication + active-account resolution | Return only caller's own profile; minimize fields and avoid unnecessary PII | Existing; test field minimization |
| `GET /api/v1/programs` | Portfolio metadata | Authentication + explicitly approved read role + tenant/org scope where applicable | Filter server-side; pagination; classification-aware field projection | Draft only; blocked |
| `GET /api/v1/regions` | Candidate location / potentially sensitive planning data | Authentication + approved read role + organization/project scope | Candidate status must remain clearly unapproved unless evidence is recorded; redact restricted site details | Draft only; blocked |
| `GET /api/v1/projects` | Project and commercial information | Authentication + approved read role + server-derived organization scope | Ignore client-supplied organization ownership; apply scope in query; pagination and field allow-list | Draft only; blocked |
| `GET /api/v1/projects/{projectId}` | Project detail | Authentication + role guard + DB-resolved project-scope guard | Load project and scope from trusted database relationship; return 404 for unknown ID and 403 for out-of-scope | Draft only; blocked |
| `POST /api/v1/projects/{projectId}/gate-submissions` | Evidence and formal workflow record | Authentication + submit permission + project-scope guard | Validate gate sequence, evidence references, immutable submission event, idempotency, and separation from review/approval | Draft only; blocked |

The matrix deliberately does not invent role codes. Before implementation, governance must approve a versioned permission catalogue that maps each action to least-privilege role codes, organization boundaries, and any exceptional oversight access.

## 3. Required request pipeline

For every protected domain route, compose controls in this order:

1. **Authentication:** verify JWT signature, issuer, audience, expiry, and allowed algorithm; resolve an active, provisioned local account.
2. **Role authorization:** explicit non-empty allow-list for the exact action; empty or missing policy denies.
3. **Resource authorization:** derive organization and project ownership from trusted database records, never from request-body or query claims.
4. **Action policy:** validate permitted fields, lifecycle transitions, evidence requirements, approval thresholds, and separation of duties.
5. **Mutation safety:** use parameterized SQL and transactions; enforce optimistic concurrency or idempotency where relevant.
6. **Audit:** append actor, action, resource, decision, timestamp, correlation/request ID, and minimal change evidence to the immutable audit stream. Never log tokens, credentials, or unnecessary personal data.
7. **Response minimization:** return only fields authorized for the caller and the data classification.

A route must not rely on frontend hiding, a client-supplied organization ID, or a generic authenticated state as authorization.

## 4. Denial and failure semantics

| Condition | Required result | Required invariant |
|---|---|---|
| Missing, invalid, expired, wrong-issuer/audience token | 401 | No handler or data mutation |
| Valid identity without active local account | 403 | No implicit account provisioning |
| Missing role or empty role policy | 403 | Deny by default |
| Organization/project scope mismatch | 403 | No resource data leakage |
| Unknown project identifier | 404 | No ownership inference |
| Authorization database unavailable | 503 | Fail closed; no fallback to client claims |
| Invalid request or evidence schema | 400/422 | No partial mutation |
| Invalid gate transition or stale version | 409 | No state change |
| Rate limit exceeded | 429 | No handler side effect |
| Unexpected server error | 500 | Generic response; details only in protected logs |

## 5. Route-level integration test requirements

Each route test suite must include positive and negative cases:

- Anonymous request is denied on protected routes.
- Authenticated user with no required role is denied.
- Empty/missing role configuration denies.
- Correct role with wrong organization is denied.
- Correct role and organization but wrong project scope is denied.
- Project scope is resolved from the database, not request-supplied ownership fields.
- Unknown project returns 404.
- Authorization-store outage returns 503 and fails closed.
- Oversight exception works only for a specifically approved role and is audit-recorded.
- Request body cannot change owner, approval status, reviewer, or audit actor.
- Self-approval and incompatible duties are denied.
- Invalid lifecycle transition produces no mutation.
- Replayed idempotency key does not duplicate a submission or decision.
- Audit event is written atomically with each successful mutation.
- Response fields do not exceed the caller's data classification.
- Pagination, filtering, and export paths enforce the same scope as detail endpoints.

Use an isolated disposable PostgreSQL instance for integration tests. Add fixtures for at least two organizations, multiple projects, multiple role assignments, expired/revoked grants, and cross-organization attempts. Tests must assert both HTTP response and unchanged database state after denial.

## 6. Approval and segregation-of-duties model

The submitter, technical reviewer, risk/safeguards reviewer, approver, procurement authority, and payment authorizer must be distinct where the approved delegation matrix requires it. A person must not approve their own submission. High-impact or financial actions require dual control and independently recorded authorization.

Do not implement financial disbursement, procurement award, reserve movement, or government-fund controls as ordinary project CRUD. Those capabilities require a separate legal authority model, financial-control design, verified funding source, approved limits, and independent assurance.

## 7. Release gates

| Gate | Required evidence | Owner | Status |
|---|---|---|---|
| A — Policy approval | Signed permission catalogue, role codes, scope rules, cross-org exceptions, segregation matrix | Project governance / legal | Pending |
| B — Route implementation | Every route explicitly composes authentication, role, scope, and action policy | Engineering | Not started |
| C — Integration tests | Complete negative/positive test suite against disposable PostgreSQL; no state mutation on denial | Engineering / QA | Not started |
| D — Independent review | Reviewer not author or approver; written findings and closure evidence | Independent security reviewer | Pending appointment |
| E — Repository controls | Admin-verified protected main, required checks/reviews, least-privilege access | Repository administrator | Pending verification |
| F — Production identity | Approved OIDC provider, MFA, session policy, account lifecycle, emergency revocation | Security / operations | Not started |
| G — Operations | Secrets manager, TLS, backups and restore test, monitoring, incident response, DR, rollback | Operations | Not started |
| H — Legal and safeguards | Privacy, legal authority, environmental/social and stakeholder acceptance as applicable | Legal / safeguards | Not started |
| I — Release authorization | Signed go/no-go record with scope, owner, rollback, and evidence references | Authorized release authority | Not started |

**No production release** until all applicable gates are evidenced and formally accepted. A documentation merge or green CI check does not satisfy independent review, legal approval, production readiness, or release authorization.

## 8. Data and public-claims safeguards

- A project record or candidate location is not proof of government approval, concession, financing, procurement award, or funding disbursement.
- Keep public funds, government reserves, commercial inventory, cooperative accounts, and private funds separately identified and accounted for.
- Do not place credentials, personal data, restricted operational details, or confidential financial information in this repository.
- Public-facing status must distinguish proposed, under assessment, approved by competent authority, funded, under implementation, and completed, with documentary evidence for each transition.

## 9. Change control and evidence

For every change to route policy, role catalogue, scope logic, approval workflow, or data classification, record:

- issue/change reference and rationale;
- affected routes, resources, and permission codes;
- author and independent reviewer;
- test run IDs and commit SHA;
- migration/rollback plan where applicable;
- approval evidence and effective date.

Review this matrix whenever the API contract or authorization implementation changes. This document is a control baseline, not a grant of authority.
