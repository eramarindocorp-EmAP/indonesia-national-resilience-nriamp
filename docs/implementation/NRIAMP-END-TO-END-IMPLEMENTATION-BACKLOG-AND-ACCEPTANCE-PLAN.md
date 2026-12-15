# NRIAMP End-to-End Implementation Backlog & Acceptance Plan

**Programme:** Indonesia National Resilience Master Plan 2027–2045  
**Document status:** Proposed delivery-control baseline — pending authorized review and adoption  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**PMO, domain PICs, register custodians:** TBD  
**Independent assurance provider:** Not appointed  
**Version:** 1.0  
**Date:** 15 December 2026

## 1. Purpose and authority boundary

This backlog translates the repository's existing governance architecture, integrated registers, assurance protocol and synthetic dashboard prototype into a sequenced, testable delivery plan. It is a planning and control artifact; it does not establish a government mandate, programme approval, budget appropriation, financing commitment, procurement award, permit, land right, community consent, or authority to commence field operations.

The Project Owner / Central Project Lead retains the coordination and decision rights expressly assigned in the approved project charter. This document does not expand those rights or appoint PMO members, domain PICs, custodians, public officials, reviewers, contractors or delivery partners. All unappointed roles remain **TBD**.

A successful pull request, CI run, dashboard indicator or technical test is not a programme stage-gate approval.

## 2. Delivery principles

1. Evidence before status: every material status must link to a dated, attributable and scope-specific evidence record.
2. No inferred authority: mandate, permits, land, consent, funding and approvals must be supported by valid written evidence from the competent authority or accountable source.
3. Segregation of funds: public funds, government reserves, commercial inventory, cooperative accounts and private funds remain separately identified, controlled, reconciled and reported.
4. Independent assurance: delivery teams do not independently assure their own work; provider appointment and scope require documented independence and competence checks.
5. Human-rights and community safeguards: affected-community engagement, grievance handling, remedy, inclusion and do-no-harm controls precede any activity that may affect people or livelihoods.
6. Security by design: least privilege, data minimization, secure development, auditability, incident response and recovery are required before sensitive data or external systems are connected.
7. Reversibility: work remains at the lowest justified lifecycle state until evidence and authorized decisions support progression.
8. Transparency without oversharing: public reporting excludes personal data, sensitive infrastructure details, credentials, confidential financial assumptions and restricted government information.

## 3. Workstreams and sequenced backlog

| ID | Workstream / deliverable | Minimum acceptance evidence | Dependency / gate |
|---|---|---|---|
| GOV-01 | Confirm authority, scope and decision-rights register | Signed charter or equivalent authority evidence; scope, exclusions, decision owner, version and effective date | Before any programme-level commitment |
| GOV-02 | Appoint PMO, domain PICs and register custodians | Written appointment, role description, delegated authority, conflict declaration and acceptance | GOV-01 |
| GOV-03 | Adopt integrated master register and identifier standard | Approved register schema, owner, change control, completeness rules and sample traceability test | GOV-01; PR #29 merged as repository baseline only |
| GOV-04 | Approve risk, issue, escalation and stop-work controls | Authorized acceptance of taxonomy, escalation thresholds, stop-work authority and restart criteria | GOV-01; PR #27 remains open draft |
| ASS-01 | Appoint independent assurance provider | Provider due diligence, competence record, independence / conflict declarations, engagement charter and reporting line | GOV-01; assurance protocol PR #30 merged as proposed standard |
| DAT-01 | Define data classification and handling | Approved classification, retention, access, sharing, residency and deletion schedule | GOV-01 |
| DAT-02 | Establish KPI dictionary and evidence lineage | KPI owner, definition, unit, formula, frequency, source, quality checks, threshold authority and lineage | GOV-03; PR #28 merged as blueprint |
| TECH-01 | Baseline application architecture and threat model | Architecture decision record, data-flow diagram, threat model, security requirements and risk disposition | GOV-01; DAT-01 |
| TECH-02 | Implement authenticated role-based access and audit trail | Approved access matrix, negative authorization tests, immutable audit events and access review evidence | TECH-01 |
| TECH-03 | Implement controlled data services and validation | Versioned schema, migration tests, input validation, reconciliation and rollback evidence | DAT-01, DAT-02, TECH-01 |
| TECH-04 | Convert dashboard prototype into governed application | UI acceptance, accessibility, mobile/responsive checks, role-based views, data freshness and source traceability | TECH-02, TECH-03 |
| FIN-01 | Establish funding-source and use-of-funds controls | Separate ledgers, source evidence, authorized signatories, reconciliation and restricted-use rules | GOV-01; no assumption of funds availability |
| FIN-02 | Establish financial model governance | Model owner, assumptions register, version control, independent model review and sensitivity documentation | FIN-01; funding data only when authorized |
| PRC-01 | Establish procurement planning and integrity controls | Procurement plan, market approach, conflict checks, evaluation criteria, approval matrix and audit trail | GOV-01; FIN-01 |
| SAFE-01 | Establish stakeholder and community safeguards | Stakeholder mapping, culturally appropriate consultation plan, grievance channel, response SLA, remedy and monitoring evidence | Authority and site-specific due diligence |
| SAFE-02 | Establish human-rights and environmental screening | Screening methodology, baseline evidence, impact assessment requirements, mitigation hierarchy and escalation | SAFE-01; applicable legal review |
| GIS-01 | Establish geospatial data governance | Data provenance, accuracy, licensing, sensitivity classification, validation and controlled access | DAT-01; no land-right or consent inference |
| OPS-01 | Define operational readiness framework | HSE, emergency response, business continuity, maintenance, training and operating procedures | Relevant permits, safeguards and design approvals |
| REP-01 | Establish executive reporting cadence | Approved reporting calendar, data cut-off, exception reporting, decision log and distribution controls | GOV-02, DAT-02 |
| CHG-01 | Establish change and configuration control | Change request, impact assessment, approval, release note, rollback and traceability | GOV-03, TECH-01 |
| EXIT-01 | Establish closure, transition and benefits review | Acceptance records, residual risk, asset/data disposition, lessons learned and post-closure ownership | All applicable workstreams |

## 4. Stage-gate model

### G0 — Concept registration
**Purpose:** Record a candidate concept without implying feasibility or commitment.  
**Entry evidence:** Unique ID, originating source, problem statement, initial geography at a non-sensitive level, sponsor/proposer and known unknowns.  
**Exit criteria:** Completeness check; explicit candidate status; initial exclusions and safeguards.  
**Prohibited:** procurement commitment, land access, public claims of approval, construction or operational activity.

### G1 — Authority and strategic alignment
**Purpose:** Establish whether the concept is within a legitimate and documented scope.  
**Exit evidence:** Mandate/authority evidence where applicable, scope decision, legal screening, alignment rationale, decision record and accountable owner.  
**Hold condition:** Missing or disputed authority, unclear jurisdiction, or unverified legal basis.

### G2 — Pre-feasibility and safeguards screening
**Purpose:** Determine whether deeper assessment is justified and safe to undertake.  
**Exit evidence:** Options analysis, initial technical and economic screening, environmental/social and human-rights screening, stakeholder map, data-quality assessment and risk register.  
**Hold condition:** Unresolved material rights, safety, environmental, community or data-access concerns.

### G3 — Feasibility and investment case
**Purpose:** Develop an evidence-based option and affordability case.  
**Exit evidence:** Feasibility studies, demand and technical basis, cost estimate maturity, lifecycle OPEX, funding-source evidence, sensitivity analysis, risk-adjusted schedule and independent review where required.  
**Hold condition:** Unverified funding, unsupported assumptions, unresolved critical risks or absent independent review where mandated.

### G4 — Authorization and procurement readiness
**Purpose:** Confirm all required decisions and controls before commitments.  
**Exit evidence:** Formal approvals by competent authorities, permits and land/rights evidence where applicable, documented community safeguards, approved budget/source, procurement strategy, contract controls and assurance disposition.  
**Hold condition:** Any missing approval, funding evidence, permit, right, safeguard or integrity clearance.

### G5 — Delivery mobilization
**Purpose:** Permit only the specifically authorized scope to mobilize.  
**Exit evidence:** Executed contracts, approved baseline, mobilization readiness, HSE plans, insurance, competent personnel, security controls and independent readiness review as applicable.  
**Hold condition:** Contract, site, safety, security, community or funding prerequisites incomplete.

### G6 — Execution and controlled change
**Purpose:** Monitor delivery against the approved baseline.  
**Exit evidence:** Verified progress, quality records, financial reconciliation, risk updates, safeguards monitoring, change approvals and audit-ready evidence.  
**Stop-work triggers:** Imminent danger, serious rights/safeguard breach, suspected fraud/corruption, unauthorized scope, material security incident, loss of legal authority or funding control failure.

### G7 — Commissioning and operational acceptance
**Purpose:** Confirm that the specific asset/service is safe, compliant and supportable.  
**Exit evidence:** Commissioning tests, defects closure, permits/certificates, operating procedures, trained operators, emergency readiness, maintenance plan, data handover and authorized acceptance.

### G8 — Benefits, transition and closure
**Purpose:** Confirm outcomes, residual obligations and responsible ownership.  
**Exit evidence:** Benefits evaluation, final financial reconciliation, asset and data disposition, unresolved-risk transfer, stakeholder close-out, lessons learned and closure authorization.

No stage progression is automatic. Each gate requires a documented decision by the competent authorized decision-maker for that scope. A gate decision must record approver authority, date, evidence references, conditions, exceptions and expiry/review date.

## 5. Minimum traceability chain

Every work package must be traceable through:

**Portfolio ID → Project ID → WBS / Work Package ID → Requirement / Deliverable ID → Milestone ID → Risk / Issue ID → Evidence ID → KPI ID → Decision ID → Change ID → Assurance Finding ID (where applicable).**

A record is not considered complete merely because an identifier exists. It must have a named accountable owner (or remain explicitly TBD), status, source, timestamp, version, access classification and evidence quality state.

## 6. Dashboard implementation acceptance criteria

The existing dashboard in `prototypes/executive-dashboard/index.html` is a static, synthetic-data prototype. The following controls are required before any operational use:

- [ ] Persistent and prominent environment label: DEMO / TEST / PRODUCTION.
- [ ] Synthetic data is isolated from all operational datasets and cannot be mistaken for live programme facts.
- [ ] Each live KPI (if later authorized) displays source, owner, unit, reporting period, last refresh and evidence link.
- [ ] Unknown, missing, disputed and stale values render as TBD / Not assessed / Stale; no fabricated zero or green status.
- [ ] Role-based access is enforced server-side, not merely hidden in the interface.
- [ ] Sensitive records are filtered before delivery to the client; no confidential data is embedded in static assets.
- [ ] Audit events cover authentication, access, export, status changes, approvals and administrative actions.
- [ ] CSV/export actions apply authorization, field minimization and audit logging.
- [ ] Keyboard navigation, visible focus, semantic headings, contrast, screen-reader labels and responsive layouts are tested.
- [ ] Automated tests cover access denial, stale data, missing evidence, invalid status transitions and export restrictions.
- [ ] Security review covers dependency policy, content security policy, injection, secrets scanning, logging, backups and recovery.
- [ ] No public-sector, financial, geospatial or third-party integration occurs without written authorization and a documented data-sharing basis.

## 7. Required test evidence

| Test ID | Scenario | Expected result |
|---|---|---|
| T-01 | Candidate record has no authority evidence | Remains G0 / hold; no approval inferred |
| T-02 | Funding field is blank or source unverified | Displays Not assessed; no financial commitment implied |
| T-03 | Evidence is expired or outside scope | Evidence flagged stale / invalid; gate cannot pass on that evidence |
| T-04 | User lacks role permission | Server rejects request; denial is audit logged |
| T-05 | KPI source is unavailable | Displays stale / unavailable, not a fabricated value |
| T-06 | Critical safeguard issue is raised | Escalation and affected-scope hold workflow is triggered |
| T-07 | Change is submitted without authorized approval | Baseline remains unchanged |
| T-08 | Export contains restricted fields | Restricted fields are excluded or export is denied and logged |
| T-09 | Assurance reviewer is part of delivery team | Conflict is declared; reviewer assignment is blocked pending resolution |
| T-10 | CI passes but formal gate evidence is absent | Technical status may pass; programme gate remains not approved |

## 8. Governance RACI — appointment-dependent

| Activity | Accountable | Responsible | Independent check |
|---|---|---|---|
| Project-level coordination | Project Owner / Central Project Lead within charter remit | Appointed PMO (TBD) | Independent assurance provider (not appointed) |
| Domain delivery | Authorized domain decision owner (TBD) | Appointed domain PIC (TBD) | Independent assurance provider (not appointed) |
| Register maintenance | Register custodian (TBD) | Designated data stewards (TBD) | Periodic data-quality / assurance review |
| Funding authorization | Competent funding authority / account owner | Authorized finance function (TBD) | Independent audit / assurance as applicable |
| Procurement decision | Competent procurement authority | Appointed procurement team (TBD) | Integrity / independent review as applicable |
| Community safeguards | Competent accountable authority (TBD) | Appointed safeguards lead (TBD) | Independent safeguards review as applicable |
| Production release | Authorized system owner (TBD) | Appointed engineering / operations team (TBD) | Security and release assurance |

This RACI is a proposed allocation template, not an appointment or delegation instrument.

## 9. Release and adoption controls

Before a workstream is marked adopted:
1. The accountable authority and scope must be documented.
2. Required roles must be appointed in writing.
3. The relevant standard, register and evidence requirements must be reviewed.
4. Open critical findings and conflicts must be resolved or formally held.
5. The decision must be recorded in the decision register.
6. The effective date, version and scope must be published to authorized users.
7. Adoption must not be inferred from repository merge, CI success or dashboard display.

Repository branch protection, mandatory reviews, CODEOWNERS and release permissions must be verified by a repository administrator. Current integration access does not establish that these settings are enabled. No production secret, token or credential may be committed to the repository.

## 10. Immediate next actions

| Priority | Action | Owner | Status |
|---|---|---|---|
| P0 | Review and resolve PR #27 risk / stop-work standard through authorized review | Project Owner to coordinate; reviewer TBD | Open draft |
| P0 | Confirm authority, scope and decision-rights evidence | Competent authority / Project Owner within remit | TBD |
| P0 | Appoint PMO, domain PICs and register custodians in writing | Authorized appointing authority | TBD |
| P1 | Appoint independent assurance provider and approve engagement charter | Authorized appointing authority | Not appointed |
| P1 | Approve data classification, KPI owners and evidence lineage | Data governance owner TBD | TBD |
| P1 | Conduct dashboard accessibility, security and functional review | Engineering owner TBD; independent reviewer TBD | Not started |
| P2 | Implement authenticated RBAC, audit trail and governed data services | Engineering owner TBD | Not started |
| P2 | Run stage-gate pilot on a single authorized candidate package | Authorized domain owner TBD | Not authorized |
| P3 | Expand only after pilot findings, assurance and formal gate decision | Authorized governance body TBD | Not authorized |

## 11. Definition of done for this backlog

This backlog is complete as a planning artifact when:
- Every workstream has a defined deliverable, dependency and acceptance evidence.
- Stage gates include entry/exit evidence and explicit hold conditions.
- Dashboard acceptance criteria distinguish technical behavior from programme authority.
- Role appointments and assurance independence remain explicit prerequisites.
- Funding, procurement, land, permits, human-rights and community safeguards are not assumed.
- All remaining unknowns are visibly marked TBD / Not assessed.

**Final status:** Proposed implementation backlog. Pending authorized review and adoption. Not a funding, procurement, mandate, permit, field-mobilization or production-release authorization.
