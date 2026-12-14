# NRIAMP Implementation Status

Last repository engineering update: 2026-12-15

## Delivered in repository
- Portfolio dashboard prototype and project master register.
- Register validation script and GitHub Actions validation workflow using an ephemeral PostgreSQL 16 service.
- Architecture, data model, security/operations baseline, API contract draft, and deployment plan.
- Provider-neutral PostgreSQL core schema migration covering organizations, identity references, roles, programs, regions, projects, gate reviews, approval decisions, risks, assets, document register, and append-only audit events.
- Data governance standard covering classification, access, approvals, privacy, evidence, security, and release conditions.
- API foundation with OIDC JWT verification, active-account lookup, database-derived roles, liveness/readiness endpoints, and authenticated `/v1/me`.
- Fail-closed authorization helper functions and unit tests for role membership and organization-scope predicates.
- Authentication hook extracted into a testable module, with negative-path tests for missing bearer tokens, invalid JWTs, missing subjects, identity-store outages, unprovisioned/inactive accounts, active principal resolution, and health-route bypass.
- API baseline now distinguishes invalid tokens (401) from identity-store/database outages (503), and prevents disabling database TLS in production configuration.

## Verified previously
- Register validation workflow completed successfully.
- The register contained 111 project records, 10 programs, and 6 candidate regions at the time of validation.
- Project approval status was not approved for all 111 records at the time of validation.
- GitHub Actions run #44 completed successfully (run ID `49361287973`): register validation, PostgreSQL 16 migration, API install/check/tests, 13-table verification, and immutable audit-trigger verification all passed. This is CI evidence against a disposable test database, not production deployment or independent assurance. [Run #44](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49361287973).

These figures describe the validated repository snapshot, not a live production database.

## Not yet implemented or verified
- No production database has been provisioned or connected.
- No identity provider, MFA, session management, or production identity lifecycle has been configured.
- Authentication failure-path tests and authorization helper predicates are implemented and unit-tested, but no domain routes exist yet and no project/financial operations are exposed. Every future route must enforce role, organization, and project scope explicitly.
- No production secrets manager, backup/restore, monitoring, incident response, or disaster recovery has been configured.
- No independent security, privacy, legal, or operational acceptance review has been completed.
- No production hosting target has been deployed or verified live.

## Required release gates
| Gate | Acceptance evidence | Status |
|---|---|---|
| R0 Repository controls | Protected branches, least-privilege access, CI checks | Pending independent verification |
| R1 Data model | Migration applied to disposable test database; schema and trigger checks pass | **Passed in CI run #44**; production database not provisioned |
| R2 Identity | Approved provider, MFA, session controls, account lifecycle tests | Not started |
| R3 Authorization | Route-level RBAC, organization/project scope, deny-by-default integration tests | Helpers authored and unit-tested; route enforcement not started |
| R4 Workflow | Gate/approval transitions, segregation of duties, immutable decision history | Not started |
| R5 API | OIDC verification, account/role lookup, health endpoints, negative-path tests, domain API | Foundation checks and unit tests passed in CI #44; additional authentication failure-path tests have now been added and require a fresh CI run; domain API remains outstanding |
| R6 Operations | Monitoring, backups, restore test, incident and DR runbooks | Not started |
| R7 Assurance | Security, privacy, legal, E&S and independent acceptance evidence | Not started |
| R8 Production release | Signed release approval, rollback plan, operational owner | Not started |

## Important operating rule
A project record is not an approval or funding commitment. No project, region, procurement, financing, or investment status may be represented as approved without documentary evidence from the competent authority. Do not populate confidential or restricted information in this public repository.

## Next execution sequence
1. Obtain independent engineering/security review of PR #1 and PR #2; both currently have no recorded review.
2. Approve the identity provider, MFA policy, database/hosting jurisdiction, and production service owner.
3. Implement and test route-level RBAC, organization/project scope, approval transitions, and segregation of duties before exposing domain APIs.
4. Provision production infrastructure and secrets through the authorized operators; complete backup/restore, monitoring, incident response, and disaster recovery tests.
5. Complete legal, privacy, security, environmental/social, and operational acceptance; then obtain a signed release decision.
