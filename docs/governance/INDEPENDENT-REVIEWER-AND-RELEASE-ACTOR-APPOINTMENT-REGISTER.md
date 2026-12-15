# NRIAMP Independent Reviewer and Release Actor Appointment Register

**Document ID:** NRIAMP-GOV-APPT-001  
**Version:** 1.0.0  
**Status:** Controlled appointment register — Project Owner has designated the release-tag creation actor; GitHub permission design and final operational gates remain open  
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
| Release-tag creation actor | Project Owner supplied the GitHub account email `eramarindocorp@gmail.com` on 16 December 2026; it matches the connected repository-owner account `eramarindocorp-EmAP` | **Designated for tag creation only; GitHub permission configuration pending** | Not the release decision approver, independent assurer, environment owner or deployment operator; cannot update/delete tags or self-approve a release |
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

## 4. Release-tag creation actor — designated; GitHub enforcement pending

**Appointee:** Ferdynand Marthing  
**GitHub username:** `eramarindocorp-EmAP`  
**GitHub account email:** `eramarindocorp@gmail.com` (matches the email supplied by the Project Owner and the connected repository-owner account)  
**Appointment authority:** Project Owner / Central Project Lead, Ferdynand Marthing  
**Designation record:** Project Owner instruction supplied on 16 December 2026  
**Role:** Controlled release-tag creation actor (not release approver)  
**Effective designation date:** 16 December 2026  
**Expiry / review date:** To be set in the formal appointment instrument  
**Acceptance:** Account identity confirmed by the Project Owner's supplied email; separate signed appointment instrument is not present in this repository.

### 4.1 Authorized scope

The designated account may create a matching `nriamp-v*` release tag only after all of the following are separately evidenced:
1. A release decision record exists for the exact version, target commit SHA, release class and target environment.
2. Required CI checks have passed on that exact commit.
3. A reviewer who is not the release-tag creator has completed the required review.
4. Project Owner / competent release authority has approved the specific release in writing.
5. All applicable security, privacy, legal, safeguards and operational gates have been accepted by the competent owners.

The designated actor is **not** authorized by this appointment to:
- Approve their own release request or satisfy independent review of their own work;
- Update, move, retarget or delete an existing `nriamp-v*` tag;
- Act as independent security/privacy/technical assurance provider;
- Automatically serve as production environment owner, operations owner or deployment operator;
- Bypass the main branch ruleset, required CI, environment approvals or any external legal/operational authorization;
- Create a tag while any required release gate is incomplete.

### 4.2 Required GitHub ruleset design — creation-only permission

The currently verified ruleset `NRIAMP — Protected Release Tags` (ID `29589996`) has one target pattern, `refs/tags/nriamp-v*`, and currently restricts **creation, update and deletion** with an empty bypass list. Do not add `eramarindocorp-EmAP` to this combined ruleset: that would grant a bypass across all included tag lifecycle rules, not only creation.

To provide the designated actor with creation-only capability while preserving tag immutability, the repository administrator must apply a layered-ruleset design. GitHub documents that overlapping rulesets aggregate their rules; restrictions in one active ruleset continue to apply even when an actor bypasses a different ruleset. See [GitHub: About rulesets and rule layering](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) and [GitHub: Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets).

Perform the change in this order to avoid a period with unprotected tag creation:

1. **Create a second active tag ruleset** named `NRIAMP — Controlled Release Tag Creation`, targeting exactly `refs/tags/nriamp-v*`. Select **Restrict creations** only. Leave **Restrict updates** and **Restrict deletions** off in this second ruleset. Add only the specific user `eramarindocorp-EmAP` to its bypass list, if GitHub resolves that exact account. Do not add a role, broad team, or repository-admin class.
2. **Edit the existing ruleset** `NRIAMP — Protected Release Tags` (ID `29589996`). Remove only **Restrict creations**. Keep **Restrict updates** and **Restrict deletions** enabled. Keep its bypass list empty.
3. Re-read both saved rulesets. Both must be **Active**, target the identical `refs/tags/nriamp-v*` pattern, and show:
   - Creation-only ruleset: creation restricted; only `eramarindocorp-EmAP` bypasses this ruleset.
   - Lifecycle-protection ruleset: updates and deletions restricted; bypass list empty.
4. Record screenshots and API read-back in Issue #37. If either ruleset cannot be saved or read back exactly, do not create a release tag and restore/retain the existing frozen configuration.

Under this design, the named actor can bypass only the creation restriction in the creation-only ruleset. The separate active lifecycle ruleset continues to deny updates and deletions to everyone because it has no bypass actors. Do not weaken or remove the lifecycle ruleset.

**Current status:** The Project Owner designation is recorded, but the second ruleset has not been created and the existing ruleset has not been split. Therefore the actor is not yet operationally enabled and the release freeze remains in force.

### 4.3 Remaining appointment record

- Written appointment instrument with scope, effective date and review/expiry date: pending repository filing.
- Exact user identity resolved by GitHub: pending administrator confirmation in the bypass picker.
- Creation-only ruleset: pending administrator configuration and read-back.
- Independent release approval and non-self-approval evidence: required for each release.
- Environment owner and deployment operator appointments: remain separate and TBD.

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
| Appointment ID | NRIAMP-REL-ACTOR-001 |
| Role / title | Controlled release-tag creation actor (not release approver) |
| Appointee full name / organization | Ferdynand Marthing / Eramarindo Corporation |
| GitHub username / team slug | `eramarindocorp-EmAP` |
| Appointment authority and evidence link | Project Owner instruction, 16 December 2026; this register and Issue #37 |
| Scope and authorized actions | Create `nriamp-v*` tags only after a separate written release approval and required evidence; no update/delete |
| Explicit exclusions / limits | No self-approval, independent assurance, environment ownership, deployment operation or ruleset bypass outside the creation-only ruleset |
| Competence evidence (if required) | TBD |
| Independence / conflict declaration | TBD |
| Repository permission requested | TBD |
| Effective date | 16 December 2026 (designation); operational enablement only after ruleset read-back |
| Expiry / review date | TBD |
| Appointee acceptance | Account email supplied by Project Owner; separate signed instrument pending |
| Revocation / replacement process | TBD |

No blank field is implied to be approved. A draft record is not an appointment.

## 8. Current release decision

**PRODUCTION RELEASE / DEPLOYMENT: HOLD.**

The following are not yet evidenced:
- Formal appointment instrument with scope and review/expiry date; creation-only ruleset split and read-back;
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
