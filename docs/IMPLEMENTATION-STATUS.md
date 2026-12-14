# NRIAMP Implementation Status

Last repository engineering update: 2026-12-15

## Delivered in repository
- Portfolio dashboard prototype and project master register.
- Register validation script and GitHub Actions validation workflow.
- Production architecture, data model, security/operations baseline, API contract draft, and deployment plan.
- Provider-neutral PostgreSQL core schema migration covering organizations, identity references, roles, programs, regions, projects, gate reviews, approval decisions, risks, assets, document register, and append-only audit events.
- Data governance standard covering classification, access, approvals, privacy, evidence, security, and release conditions.

## Verified previously
- Register validation workflow completed successfully.
- The register contained 111 project records, 10 programs, and 6 candidate regions at the time of validation.
- Project approval status was not approved for all 111 records at the time of validation.

These figures describe the validated repository snapshot, not a live production database.

## Not yet implemented or verified
- No production database has been provisioned or connected.
- No identity provider, MFA, session management, or application RBAC enforcement has been integrated.
- An API service foundation now exists under `services/api`: OIDC JWT verification, active-account lookup, database-derived roles, liveness/readiness endpoints, and authenticated `/v1/me`. It is not deployed and does not yet expose project or financial operations.
- No production secrets manager, backup/restore, monitoring, incident response, or disaster recovery has been configured.
- No independent security, privacy, legal, or operational acceptance review has been completed.
- GitHub Pages or any other production hosting target has not been verified as live.

## Required release gates
| Gate | Acceptance evidence | Status |
|---|---|---|
| R0 Repository controls | Protected branches, least-privilege access, CI checks | Pending independent verification |
| R1 Data model | Migration applied to disposable test database; schema and constraint tests pass | Migration authored; application test pending |
| R2 Identity | Approved provider, MFA, session controls, account lifecycle tests | Not started |
| R3 Authorization | RBAC and organization/project scope tests, deny-by-default | Not started |
| R4 Workflow | Gate/approval transitions, segregation of duties, immutable decision history | Not started |
| R5 API | OIDC-verified API foundation, account/role lookup, health endpoints, unit/config checks; domain API and full authorization tests | Foundation authored; CI verification pending |
| R6 Operations | Monitoring, backups, restore test, incident and DR runbooks | Not started |
| R7 Assurance | Security, privacy, legal, E&S and independent acceptance evidence | Not started |
| R8 Production release | Signed release approval, rollback plan, operational owner | Not started |

## Important operating rule
A project record is not an approval or funding commitment. No project, region, procurement, financing, or investment status may be represented as approved without documentary evidence from the competent authority. Do not populate confidential or restricted information in this public repository.

## Next execution sequence
1. Apply the migration to an isolated PostgreSQL test instance and run schema/constraint tests (CI workflow now includes an ephemeral PostgreSQL service).
2. Confirm the authorized identity provider and hosting/database jurisdiction.
3. Implement API and authorization middleware against the approved identity architecture.
4. Add workflow transition rules and approval segregation tests.
5. Complete security, privacy, legal, and operational assurance before any production data migration.
