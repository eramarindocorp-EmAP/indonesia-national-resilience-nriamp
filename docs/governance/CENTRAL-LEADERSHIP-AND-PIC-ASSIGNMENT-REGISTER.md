# NRIAMP Central Leadership and PIC Assignment Register

**Document status:** Interim operating baseline  
**Effective basis:** Project Owner direction recorded 15 December 2026  
**Approval boundary:** This register records the internal project reporting structure. It does not create public authority, government mandate, funding approval, concession, or legal delegation beyond authority lawfully held by the relevant entities.

## 1. Central leadership

**Ferdynand Marthing — Project Owner and Central Project Lead**

All NRIAMP workstreams, project coordination, technical delivery, documentation, and internal reporting remain under the central leadership and direction of Ferdynand Marthing until a subsequent written delegation or approved governance revision is issued.

Strategic decisions, prioritization, scope changes, internal appointments, and project-level direction are reserved to the Project Owner, subject to applicable law, contracts, corporate governance, and any authority held by external public bodies.

## 2. Workstream reporting structure

The following workstreams report to the Project Owner. Their PIC names are intentionally left **TBD** and will be designated later by Ferdynand Marthing.

| Workstream | Reporting line | PIC |
|---|---|---|
| Project Management Office (PMO) | Project Owner | TBD |
| Engineering & Technology | Project Owner | TBD |
| Data, GIS & Operations | Project Owner | TBD |
| Legal, Compliance & Safeguards | Project Owner | TBD |
| Security, Privacy & Risk | Project Owner | TBD |
| Finance & Administration | Project Owner | TBD |
| Procurement & Supply Chain | Project Owner | TBD |
| Monitoring, Evaluation & Reporting | Project Owner | TBD |
| Stakeholder & Community Engagement | Project Owner | TBD |

No individual is appointed by this register. A PIC becomes assigned only after an explicit designation by the Project Owner, with scope, decision limits, reporting duties, and effective date recorded.

## 3. Interim operating rules while PICs are TBD

1. No workstream may claim an appointed PIC until a written designation is recorded.
2. Work may proceed on documentation, architecture, test preparation, data quality, and non-production implementation within the approved repository scope.
3. Any action involving funds, procurement commitments, public assets, land, concessions, government approvals, personal data, or community safeguards requires the applicable legal authority and documented approvals; Project Owner direction alone does not substitute for those requirements.
4. Candidate locations and proposed projects remain candidates until the relevant feasibility, consultation, legal, environmental/social, and public authority gates are evidenced.
5. Public funds, government reserves, commercial inventory, cooperative accounts, and private corporate funds must remain separately identified and controlled.
6. No production deployment, financial disbursement, or sensitive data access may be inferred from a code merge or successful CI run.

## 4. Assurance and segregation of duties

Central leadership and independent assurance are different functions. The Project Owner retains internal strategic direction, but a person who authors or administers a material security control must not be recorded as the independent reviewer of that same work.

The Project Owner confirmed on 15 December 2026, in repository Issue #38, that the GitHub account `eramarindocorporation-oss` is operated by a person independent of the PR author. The repository owner connection recorded write-level permission for that account. The account has submitted GitHub approvals on governance PRs #39 and #40 and Actions-hardening PR #41.

This evidence supports the use of that account for **repository governance review**. It does not, by itself, establish professional competence for security, privacy, legal, engineering, operational or statutory assurance, nor does it appoint the account as production release authority. The reviewer's formal scope, competence evidence, conflict declaration and written acceptance remain to be recorded. A separate qualified independent assurance provider for technical/security and operational readiness remains **not yet appointed**.

## 4.1 Controlled release-tag creation actor designation

On 16 December 2026, the Project Owner designated **Ferdynand Marthing** (GitHub account `eramarindocorp-EmAP`, account email `eramarindocorp@gmail.com`) as the controlled release-tag creation actor for the `nriamp-v*` tag namespace.

This is a narrow execution role only. It does not make the appointee the independent reviewer or final approver of their own release, independent security/privacy assurer, production environment owner, or deployment operator. Each tag creation requires a separate written release decision, passing CI on the exact commit, independent review, and satisfaction of all applicable release gates.

GitHub's current combined tag ruleset (ID `29589996`) still restricts creation, update and deletion with an empty bypass list. The designated account is **not yet operationally enabled**. Repository administration must first configure the two-layer ruleset design recorded in the appointment register and Issue #37: a creation-only ruleset with the specific account bypass, plus a separate active update/deletion ruleset with no bypass actors. Until both rulesets are saved and verified, the existing release freeze remains in effect.

## 5. Appointment record template

For each future PIC designation, record:
- Workstream and role title;
- Full name and organization;
- Delegated responsibilities and decision limits;
- Reporting frequency and escalation path;
- Conflicts-of-interest declaration where relevant;
- Effective date and approving record;
- Acceptance by the appointed person.

## 6. Change control

Only a written instruction from the Project Owner or a formally authorized successor may amend this interim assignment register. Every amendment must preserve a dated record and must not retrospectively imply that an unappointed PIC had authority.

---
**Current status:** Central leadership established; workstream PICs not yet appointed; independent repository governance reviewer identity confirmed by Project Owner and GitHub approvals evidenced on PRs #39–#41; reviewer competence/scope record and independent technical/security assurance appointment remain pending; release-tag creation actor designated as Ferdynand Marthing / `eramarindocorp-EmAP` with operational enablement pending the creation-only ruleset split; environment owners remain unappointed; operational and production release gates remain separate and applicable.
