# NRIAMP Implementation Status

Last repository engineering update: 2026-12-15

## Repository integration status
- PR #1 (data governance, PostgreSQL core schema, portfolio validation and CI baseline) is merged.
- PR #2 (API service foundation, OIDC authentication and runtime controls) is merged.
- PR #3 (fail-closed role, organization, and project-scope authorization guards) is merged.
- PR #3 authorization-guard integration commit: `7b5e5a58317a49a4b2e0683e099c45aef78acd79`.
- PR #4 documentation reconciliation is merged; the current `main` commit at this status update is `8f314406fc0764277d406796650954b46ecd845a`.
- PR #3 has no recorded independent review submission. The merge and passing CI are not substitutes for independent security approval.
- Current branch-protection/ruleset configuration could not be re-verified through the connected GitHub integration because the API returned 403 (insufficient integration permission). A repository administrator must verify required reviews, status checks, and least-privilege settings directly in GitHub.

## Delivered in repository
- Portfolio dashboard prototype and project master register.
- Register validation script and GitHub Actions validation workflow using an ephemeral PostgreSQL 16 service.
- Architecture, data model, security/operations baseline, API contract draft, and deployment plan.
- Provider-neutral PostgreSQL core schema migration covering organizations, identity references, roles, programs, regions, projects, gate reviews, approval decisions, risks, assets, document register, and append-only audit events.
- Data governance standard covering classification, access, approvals, privacy, evidence, security, and release conditions.
- API foundation with OIDC JWT verification, active-account lookup, database-derived roles, liveness/readiness endpoints, and authenticated `/v1/me`.
- Fail-closed authorization helper functions, reusable Fastify role/organization/project-scope guards, and tests covering denial, cross-organization exceptions, parameterized project lookup, unknown projects, and authorization-store outages.
- Authentication hook extracted into a testable module, with negative-path tests for missing bearer tokens, invalid JWTs, missing subjects, identity-store outages, unprovisioned/inactive accounts, active principal resolution, and health-route bypass.
- API baseline distinguishes invalid tokens (401) from identity-store/database outages (503), and prevents disabling database TLS in production configuration.

## Latest CI verification
PR #3's merge commit `7b5e5a58317a49a4b2e0683e099c45aef78acd79` passed GitHub Actions:
- [Pull request workflow run #64](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49363434938) — completed successfully.
- [Main-branch push workflow run #65](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49363583604) — completed successfully on the PR #3 integration.
- [Documentation PR validation run #68](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49364146926) — completed successfully for PR #4.
- [Main-branch push workflow run #69](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/actions/runs/49364349613) — completed successfully on current `main` after PR #4 merge.
- Both workflows validated the portfolio register (111 project records, 10 programs, 6 regional candidates), applied the migration to a disposable PostgreSQL 16 service, checked the API, ran tests, and verified 13 core tables plus the immutable audit trigger.
- API test output in both runs: **25 passed, 0 failed**. This includes the newly added role, organization-scope, and project-scope guard tests.
- All steps in both workflow jobs completed successfully.

The workflow database is disposable and exists only during CI. These results verify the tested PR merge snapshot; they do not establish production deployment, production database readiness, independent assurance, or live service availability.

## Portfolio data snapshot
- The validated register contained 111 project records, 10 programs, and 6 candidate regions.
- At that validation point, all 111 project records had approval status marked not approved.
- These figures describe a repository data snapshot, not a live production database. Candidate sites and projects must remain clearly labelled until documentary evidence and competent-authority decisions are recorded.

## Not yet implemented or verified
- No production database has been provisioned or connected.
- No identity provider, MFA, session management, or production identity lifecycle has been configured.
- Reusable role/organization/project-scope guards are implemented and unit-tested. No domain routes exist yet and no project/financial operations are exposed. Every future route must explicitly compose authentication, role, organization/project scope, and action-specific policy checks; these guard factories are not automatically applied.
- No production secrets manager, backup/restore, monitoring, incident response, or disaster recovery has been configured.
- No independent security, privacy, legal, environmental/social, or operational acceptance review has been completed.
- No production hosting target has been deployed or verified live.
- Branch protection, required status checks, and independent-review enforcement require direct verification by a repository administrator; current connector permissions do not expose this configuration.

## Required release gates
| Gate | Acceptance evidence | Status |
|---|---|---|
| R0 Repository controls | Protected branches, least-privilege access, required CI checks, independent review | Pending administrator verification; PR #3 has no recorded independent review |
| R1 Data model | Migration applied to disposable test database; schema and trigger checks pass | **Passed in CI run #64**; production database not provisioned |
| R2 Identity | Approved provider, MFA, session controls, account lifecycle tests | Not started |
| R3 Authorization | Route-level RBAC, organization/project scope, deny-by-default integration tests | Reusable guards and 12 authorization-guard unit tests pass in CI; no domain routes yet, so route integration and DB-backed authorization integration tests remain outstanding |
| R4 Workflow | Gate/approval transitions, segregation of duties, immutable decision history | Not started |
| R5 API | OIDC verification, account/role lookup, health endpoints, negative-path tests, domain API | **25 API tests passed in CI run #64**; domain API remains outstanding |
| R6 Operations | Monitoring, backups, restore test, incident and DR runbooks | Not started |
| R7 Assurance | Security, privacy, legal, E&S and independent acceptance evidence | Not started |
| R8 Production release | Signed release approval, rollback plan, operational owner | Not started |

## Important operating rule
A project record is not an approval or funding commitment. No project, region, procurement, financing, or investment status may be represented as approved without documentary evidence from the competent authority. Keep public funds, government reserves, commercial inventory, cooperative accounts, and private funds separately identified and accounted for. Do not populate confidential or restricted information in this public repository.

## Next execution sequence
1. Have a repository administrator verify/configure branch protection, required CI checks, least-privilege access, and independent reviewer requirements.
2. Obtain independent post-merge engineering/security review of PR #1–#3, including authorization guard semantics and repository controls.
3. Approve the identity provider, MFA policy, database/hosting jurisdiction, and production service owner.
4. Implement and test route-level RBAC, organization/project scope, approval transitions, and segregation of duties before exposing domain APIs.
5. Provision production infrastructure and secrets through authorized operators; complete backup/restore, monitoring, incident response, and disaster recovery tests.
6. Complete legal, privacy, security, environmental/social, and operational acceptance; then obtain a signed release decision.
