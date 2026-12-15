# NRIAMP Independent Reviewer and Release Actor Appointment Register

**Document ID:** NRIAMP-GOV-APPT-001  
**Version:** 1.0.0  
**Status:** Controlled appointment register — open; appointments and evidence remain subject to the approvals recorded below  
**Repository:** `eramarindocorp-EmAP/indonesia-national-resilience-nriamp`  
**Tracking issues:** [#38 — Independent Reviewers and CODEOWNERS](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/issues/38); [#37 — Release Tag and Deployment Controls](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/issues/37)

## 1. Purpose and authority boundary

This register separates project ownership, repository governance review, specialist independent assurance, release authorization, environment ownership and deployment execution.

A GitHub username, repository permission, review submission, environment reviewer setting or successful CI run is not by itself an appointment to exercise every one of these roles. Each appointment must identify a real person or team, scope, competence where relevant, authority limits, effective date, acceptance and review/expiry date.

This register does not create statutory authority, government mandate, funding approval, procurement authority, land rights, permits, concessions, operational acceptance or production deployment authorization.

## 2. Current evidenced roles

| Role | Current evidence | Current disposition | Boundary |
|---|---|---|---|
| Project Owner / Central Project Lead | Recorded in the project leadership register and repository governance materials | Ferdynand Marthing | Strategic project direction and internal appointments; does not replace external legal or public authority |
| Independent repository governance reviewer | Project Owner confirmation in Issue #38 states that `eramarindocorporation-oss` is operated by a person independent of the PR author; repository permission was recorded as write; GitHub reviews were submitted on PRs #39, #40 and #41 | Identity and repository-review activity evidenced for governance PRs | This evidence is not a professional competence record and does not appoint a production release actor or technical/security assurance provider |
| Independent technical/security/privacy assurance provider | No competence profile, engagement instrument, scope, or assurance report recorded | **Not appointed** | No independent security, privacy, engineering, legal, safeguards or operational readiness certification may be claimed |
| Release actor / release authority | No written appointment, accepted scope or effective date recorded | **Not appointed** | Active protected tag ruleset has an empty bypass list; production release tag creation remains frozen |
| Production environment owner | No written appointment recorded | **TBD** | No production credential custody or operational acceptance authority is implied |
| Staging environment owner | No written appointment recorded | **TBD** | Environment reviewer setting is not an owner appointment |
| Deployment operator | No written appointment recorded | **TBD** | No production deployment is authorized |
| Repository administrator | GitHub settings have been configured through the repository owner interface; formal administrator role/scope record is not in this register | **To be evidenced** | Must be a person with the actual GitHub permissions required for each setting |
| CODEOWNERS path owners | No `CODEOWNERS` file found at repository root or `.github/CODEOWNERS` on `main`; no approved ownership map is recorded | **Not established** | Do not create operative CODEOWNERS entries until exact usernames/team slugs and ownership scopes are confirmed |

## 3. Independent repository governance reviewer — evidence and limitation

The repository governance issue records that the Project Owner confirmed the reviewer account is operated by a different person from the PR author. The account was separately recorded as having write-level repository permission.

Actual review submissions recorded in GitHub include:

| Pull request | Review state | Date/time (UTC) | Scope evidence |
|---|---|---|---|
| PR #39 — administrator closeout runbook | APPROVED | 15 Dec 2026, 13:37:18 | Governance documentation |
| PR #40 — successor implementation evidence register | APPROVED | 15 Dec 2026, 13:58:44 | Governance documentation |
| PR #41 — full-SHA Actions pinning | APPROVED | 15 Dec 2026, 16:40:17 and 17:21:47 | Repository workflow hardening |

These records establish that the account submitted actual GitHub review approvals on these changes. They do not evidence the reviewer's professional qualifications, specialist competence, conflict declaration, signed appointment or acceptance of a continuing assurance mandate.

**Permitted current description:** independent repository governance reviewer for the specific reviewed repository changes, subject to the Project Owner's recorded identity confirmation.

**Not permitted without further evidence:** independent security auditor, penetration tester, privacy officer, legal approver, production release authority, environment owner or deployment approver with broad authority.

Before assigning a continuing or specialist scope, record:
1. Reviewer's legal/preferred name and organization in an appropriately access-controlled record;
2. GitHub username and confirmation that the account is controlled by the appointee;
3. Relevant competence and experience for the review domain;
4. Independence and conflict-of-interest declaration;
5. Exact paths, systems and decisions within scope;
6. Exclusions and matters requiring another specialist;
7. Reporting line and direct escalation route;
8. Written acceptance, appointment authority and effective date;
9. Review/expiry date and revocation process.

Do not place private identity documents, personal contact details or sensitive credentials in this public repository.

## 4. Release actor appointment — intentionally unassigned

**Release actor:** TBD  
**GitHub username or team slug:** TBD  
**Appointment authority:** Project Owner, through a separate written appointment record  
**Scope:** No authority currently delegated  
**Effective date / expiry / review date:** TBD  
**Acceptance by appointee:** Not received

### Release freeze currently in effect

GitHub ruleset `NRIAMP — Protected Release Tags` (ID `29589996`) is Active and targets `refs/tags/nriamp-v*`. It restricts tag creation, updates and deletion. Its bypass actor list is empty and GitHub reports current-user bypass as `never`.

Because tag creation is restricted and no bypass actor is configured, the matching production release-tag namespace is intentionally frozen. Do not add the reviewer account, repository administrator, Project Owner, a broad team or any other actor as a bypass actor merely to make releases operable.

Before a release actor can be enabled, the Project Owner must approve an individual or narrowly scoped team in writing. The appointment must explicitly state:
- Identity and verified GitHub account/team;
- What tag and release operations are authorized;
- Whether creation, update, deletion or publication rights are allowed;
- Prohibition on approving the actor's own release request;
- Required independent review and release evidence;
- Environment and project boundaries;
- Effective date, expiry/review date and revocation procedure;
- Conflict-of-interest and incident escalation requirements.

After the appointment is approved and accepted, an authorized repository administrator may add only that actor/team to the tag ruleset bypass list, re-read the saved rule, and record evidence. Until then, keep bypass empty and production release **HOLD**.

## 5. Environment roles and current protections

Administrator screenshots show the following repository environments:
- `staging`: required reviewer `eramarindocorporation-oss`, prevent self-review enabled, administrator bypass disabled, deployment branch restricted to `main`.
- `production`: required reviewer `eramarindocorporation-oss`, prevent self-review enabled, administrator bypass disabled, deployment tag restricted to `nriamp-v*`.
- `staging.`: duplicate-looking name with trailing period; same reviewer and protection pattern, deployment branch restricted to `main`.

The reviewer entry is a GitHub environment approval control; it is not proof that the account is the environment owner, production release actor or operational service owner. Written owner and approver scope records remain outstanding. Environment secrets/variables must remain absent until credential owners, purpose, least-privilege scope, rotation and incident processes are approved.

The `staging.` environment is not deleted by this register. Current workflow inspection across 38 branches found no `environment:` declaration or deployment job. However, the GitHub Deployments history could not be read through the connected interface and the direct repository `/deployments` page returned 404. Historical or external usage is therefore not ruled out.

## 6. CODEOWNERS decision

No operative CODEOWNERS file is currently recorded at repository root or `.github/CODEOWNERS` on `main`.

Do not create a file using guessed usernames, a reviewer account as a blanket owner, or assumed teams. Before implementing CODEOWNERS, approve:
- Exact GitHub user/team slugs;
- Repository permission and team membership;
- File/path ownership boundaries;
- Backup owner and coverage for absence/conflict;
- Whether mandatory Code Owner review is appropriate for each path;
- A validation check confirming all entries resolve.

Until that decision is approved, retain the existing branch ruleset's required pull-request review and independent approval controls without claiming Code Owner review is enforced.

## 7. Appointment record — fill only after written approval

| Field | Required entry |
|---|---|
| Appointment ID | TBD |
| Role / title | TBD |
| Appointee full name / organization | TBD |
| GitHub username / team slug | TBD |
| Appointment authority and evidence link | TBD |
| Scope and authorized actions | TBD |
| Explicit exclusions / limits | TBD |
| Competence evidence (if required) | TBD |
| Independence / conflict declaration | TBD |
| Repository permission requested | TBD |
| Effective date | TBD |
| Expiry / review date | TBD |
| Appointee acceptance | TBD |
| Revocation / replacement process | TBD |

No blank field is implied to be approved. A draft record is not an appointment.

## 8. Current release decision

**PRODUCTION RELEASE / DEPLOYMENT: HOLD.**

The following are not yet evidenced:
- Written release actor appointment and acceptance;
- Written production environment owner and operations owner;
- Specialist independent security/privacy/engineering assurance with competence evidence and findings disposition;
- Historical deployment and external integration check for the duplicate-looking `staging.` environment;
- A controlled non-production test of the tag/deployment gate using an approved test method that does not create a production-pattern tag;
- Final independent review of this appointment register and the complete closeout evidence.

No production tag, release, deployment, secret, funding action, procurement action, contracting action, or sensitive-data integration is authorized by this register or by a successful PR/CI result.

---

**Register owner:** Project Governance — appointment pending  
**Approval authority for project appointments:** Project Owner, within lawful authority  
**Repository administrator:** To be evidenced  
**Independent repository governance reviewer:** Identity confirmed; ongoing scope/competence record pending  
**Independent technical/security assurance provider:** Not appointed  
**Release actor:** Not appointed  
**Production environment owner:** TBD  
**Next review:** After written role appointment decisions and final repository evidence read-back
