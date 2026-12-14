# NRIAMP Implementation Status

Last repository engineering update: 2026-12-15

## Repository integration status
- PR #1 (data governance, PostgreSQL core schema, portfolio validation and CI baseline) is merged.
- PR #2 (API service foundation, OIDC authentication and runtime controls) is merged.
- Both pull requests were merged into `main`; the current main commit at this update is `c9ac789e7d574e122dedf62bdb2f020b5102c6e4`.
- No independent review submissions are recorded for either merged pull request. This is a governance gap, not evidence of independent approval.
- The GitHub `main` branch was observed without branch protection or required status checks. Repository controls therefore remain a release blocker until configured and independently verified.

## Delivered in repository
- Portfolio dashboard prototype and project master register.
- Register validation script and GitHub Actions validation workflow using an ephemeral PostgreSQL 16 service.
- Architecture, data model, security/operations baseline, API contract draft, and deployment plan.
- Provider-neutral PostgreSQL core schema migration covering organizations, identity references, roles, programs, regions, projects, gate reviews, approval decisions, risks, assets, document register, and append-only audit events.
- Data governance standard covering classification, access, approvals, privacy, evidence, security, and release conditions.
- API foundation with OIDC JWT verification, active-account lookup, database-derived roles, liveness/readiness endpoints, and authenticated `/v1/me`.
- Fail-closed authorization helper functions, reusable Fastify role/organization/project-scope guards, and unit tests covering denial, cross-organization exceptions, parameterized project lookup, unknown projects, and authorization-store outages.
- Authentication hook extracted into a testable module, with negative-path tests for missing bearer tokens, invalid JWTs, missing subjects, identity-store outages, unprovisioned/inactive accounts, active principal resolution, and health-route bypass.
- API baseline distinguishes invalid tokens (401) from identity-store/database outages (503), and prevents disabling database TLS in production configuration.

## Latest CI verification
The merged PR #2 head commit `7b74af7491228feae881e68fab864615a94adf1d` passed both workflow runs:
- [Push run #58](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49362418373) — completed successfully.
- [Pull request run #59](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49362425085) — completed successfully.
- All workflow steps passed, including register validation, API install/check/tests, PostgreSQL 16 migration, verification of all 13 core tables, and verification of the immutable audit trigger.
- The API test suite reported 17 tests passed and 0 failed.

The workflow database is disposable and exists only during CI. These results verify the tested repository commit; they do not establish production deployment, production database readiness, independent assurance, or live service availability. The merge commit itself is `c9ac789e7d574e122dedf62bdb2f020b5102c6e4`.

## Portfolio data snapshot
- The previously validated register contained 111 project records, 10 programs, and 6 candidate regions.
- At that validation point, all 111 project records had approval status marked not approved.
- These figures describe a repository data snapshot, not a live production database. Candidate sites and projects must remain clearly labelled until documentary evidence and competent-authority decisions are recorded.

## Not yet implemented or verified
- No production database has been provisioned or connected.
- No identity provider, MFA, session management, or production identity lifecycle has been configured.
- Authentication failure-path tests and reusable role/organization/project-scope guards are implemented and unit-tested. No domain routes exist yet and no project/financial operations are exposed. Every future route must explicitly compose authentication, role, organization/project scope, and action-specific policy checks; these guard factories are not automatically applied.
- No production secrets manager, backup/restore, monitoring, incident response, or disaster recovery has been configured.
- No independent security, privacy, legal, environmental/social, or operational acceptance review has been completed.
- No production hosting target has been deployed or verified live.
- Repository branch protection and required review/status-check rules remain unverified and were observed disabled on `main`.

## Required release gates
| Gate | Acceptance evidence | Status |
|---|---|---|
| R0 Repository controls | Protected branches, least-privilege access, required CI checks, independent review | Pending; branch protection was observed disabled and PR reviews are absent |
| R1 Data model | Migration applied to disposable test database; schema and trigger checks pass | **Passed in CI run #59**; production database not provisioned |
| R2 Identity | Approved provider, MFA, session controls, account lifecycle tests | Not started |
| R3 Authorization | Route-level RBAC, organization/project scope, deny-by-default integration tests | Reusable guards authored and unit-tested; no domain routes yet, so route integration and DB-backed authorization integration tests remain outstanding |
| R4 Workflow | Gate/approval transitions, segregation of duties, immutable decision history | Not started |
| R5 API | OIDC verification, account/role lookup, health endpoints, negative-path tests, domain API | **Foundation and 17 unit tests passed in CI run #59; 12 targeted route-guard unit tests passed in an isolated local Node.js test run; fresh GitHub Actions verification is still outstanding; domain API remains outstanding |
| R6 Operations | Monitoring, backups, restore test, incident and DR runbooks | Not started |
| R7 Assurance | Security, privacy, legal, E&S and independent acceptance evidence | Not started |
| R8 Production release | Signed release approval, rollback plan, operational owner | Not started |

## Important operating rule
A project record is not an approval or funding commitment. No project, region, procurement, financing, or investment status may be represented as approved without documentary evidence from the competent authority. Keep public funds, government reserves, commercial inventory, cooperative accounts, and private funds separately identified and accounted for. Do not populate confidential or restricted information in this public repository.

## Next execution sequence
1. Configure and verify GitHub branch protection, required CI checks, least-privilege access, and independent reviewer requirements.
2. Obtain independent post-merge engineering/security review of the merged schema, authentication baseline, and repository controls.
3. Approve the identity provider, MFA policy, database/hosting jurisdiction, and production service owner.
4. Implement and test route-level RBAC, organization/project scope, approval transitions, and segregation of duties before exposing domain APIs.
5. Provision production infrastructure and secrets through authorized operators; complete backup/restore, monitoring, incident response, and disaster recovery tests.
6. Complete legal, privacy, security, environmental/social, and operational acceptance; then obtain a signed release decision.
