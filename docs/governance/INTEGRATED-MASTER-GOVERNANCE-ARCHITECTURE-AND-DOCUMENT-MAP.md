# NRIAMP Integrated Master Governance Architecture and Document Map

**Document status:** Proposed architecture and navigation standard — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Planning horizon:** 2027–2045  
**PMO / domain PICs:** TBD  
**Independent assurance provider:** Not yet appointed  
**Last structured update:** 15 December 2026

## 1. Purpose

This document provides a controlled map of NRIAMP governance, planning, technical, delivery and assurance artefacts. It explains how documents relate, which decisions they support, and which controls must remain independent. It is a documentation and coordination instrument only.

It does not establish government mandate, national programme approval, public-sector sponsorship, funding, permits, land rights, community consent, procurement award, data-sharing authority or operational readiness. Eramarindo Corporation is a proposed private-sector partner, not a government authority.

## 2. Architecture layers

| Layer | Purpose | Core artefacts | Decision boundary |
|---|---|---|---|
| L0 — Ownership and mandate | Establish project ownership, scope and authority boundaries | Project Ownership Charter; authority and decision-rights register | Project coordination is not statutory authority |
| L1 — Portfolio and lifecycle | Define portfolio structure, project intake and stage progression | Project Master Register; Lifecycle / Stage-Gate Governance; Master Implementation Roadmap | No package inherits another package's approval |
| L2 — Domain architecture | Define technical and functional requirements | GIS / geodata; monitoring and reporting; cybersecurity and continuity; data platform; finance and procurement | Architecture is not authorization to procure or operate |
| L3 — Delivery controls | Define work breakdown, milestones, dependencies and readiness | Implementation WBS; Cross-Domain Dependency Matrix; Programme Readiness Framework | Schedule status is not gate approval |
| L4 — Operational governance | Define SOP control, evidence, escalation and accountable roles | Operational Governance Manual; Master Evidence Register; Risk, Audit and Operational Readiness | PICs remain TBD until formally appointed |
| L5 — Independent assurance | Verify control design, evidence quality and gate compliance | Independent review plan, findings register, closure evidence | Reviewer must be independent of delivery and cannot be self-appointed by the delivery owner |
| L6 — Decision and authorization | Record formal decisions by competent authorities | Gate decision records; funding approvals; legal/permit records; procurement approvals; operational acceptance | Each authority acts only within its legal and delegated remit |

## 3. Repository document map

The following references are repository navigation pointers. Their presence in the repository does not imply approval, adoption or operational activation.

| Reference | Artefact | Role in the architecture | Status known from repository history |
|---|---|---|---|
| PR #6 | Project Ownership Charter | Ownership, role boundaries and decision rights | Merged; independent review evidence not recorded |
| PR #7 | API Route Authorization and Release Control Matrix | Application access and release-control design | Merged; independent review evidence not recorded |
| PR #8 | Protected Route Guard Composition and leadership/PIC register | Access-control composition and role register | Merged; independent review evidence not recorded |
| PR #9 | HTTP integration tests and permission catalogue template | Technical verification support | Merged; independent review evidence not recorded |
| PR #10 | Project Master Register and Lifecycle / Stage-Gate Governance | Portfolio and lifecycle baseline | Merged; independent review evidence not recorded |
| PR #11 | GIS, Finance, Procurement and Assurance Standards | Cross-domain standards | Merged; independent review evidence not recorded |
| PR #12 | Executive Dashboard and KPI Monitoring Framework | Management visibility and KPI design | Merged; independent review evidence not recorded |
| PR #13 | Data Platform, Database and Lifecycle Workflow | Data architecture and workflow design | Merged; independent review evidence not recorded |
| PR #14 | Finance and Procurement Workflows | Financial/procurement process design | Merged; independent review evidence not recorded |
| PR #15 | GIS Integration Architecture | Geospatial integration design | Open draft at last recorded check; revalidate current state |
| PR #16 | Risk, Audit and Operational Readiness | Risk and operational control design | Merged; independent review evidence not recorded |
| PR #17 | National Monitoring and Reporting Architecture | Monitoring and reporting design | Merged; independent review evidence not recorded |
| PR #18 | Stakeholder Engagement and Community Safeguards | Engagement, grievance and safeguards design | Merged; independent review evidence not recorded |
| PR #19 | Cybersecurity and Business Continuity Architecture | Security and continuity design | Merged; independent review evidence not recorded |
| PR #20 | Master Implementation Roadmap 2027–2045 | Strategic sequencing and delivery horizon | Open draft at last recorded check; revalidate current state |
| PR #21 | Cross-Domain Dependency and Interface Matrix | Dependency and interface control | Open draft at last recorded check; revalidate current state |
| PR #22 | Operational Governance Manual and Master Evidence Register | Operational governance and evidence control | Open draft at last recorded check; revalidate current state |
| PR #23 | Repository Protection and Approval Governance Standard | Repository-level approval and protection controls | Open draft at last recorded check; admin verification required |
| PR #24 | Implementation WBS and Milestone Control Register | Work packages and milestone control | Merged; independent review evidence not recorded |
| PR #25 | Programme Readiness and Implementation Control Framework | Gate readiness, hold points and evidence packs | Merged; no review submissions were recorded when checked |

The repository's live PR state must be checked before relying on any status above. This table is a historical index, not a substitute for GitHub's current record.

## 4. Required control relationships

1. The Project Ownership Charter defines the ownership and decision-routing boundary.
2. The Project Master Register is the authoritative index for candidate packages and lifecycle status, subject to formal governance adoption.
3. The roadmap and WBS must use consistent project/package identifiers and milestone definitions.
4. The dependency matrix must identify upstream evidence and interfaces without treating dependencies as approvals.
5. Domain architecture documents define requirements and controls; they do not authorize implementation.
6. The readiness framework defines evidence needed at each gate and mandatory hold points.
7. The evidence register records source, version, owner, validation status and decision reference.
8. Risk and audit artefacts track findings, treatment, residual exposure and closure evidence.
9. Independent assurance reviews evidence separately from delivery and reports unresolved findings without delivery-team alteration.
10. The formal decision register records the competent decision-maker, authority basis, conditions, date and expiry.

## 5. Single source of truth and identifier policy

Each candidate initiative and work package should receive a stable identifier before detailed planning. The same identifier must be used across the portfolio register, roadmap, WBS, dependency matrix, risk register, evidence register, procurement package and decision record.

Recommended identifier pattern:

`NRIAMP-[DOMAIN]-[REGION]-[SEQUENCE]`

This is a proposed convention only. Do not assign production identifiers to real projects until the PMO adopts the convention and confirms uniqueness.

Every artefact should carry:
- document ID and title;
- owner and accountable approver;
- version and effective date;
- status: draft, proposed, under review, approved, superseded or withdrawn;
- source references and evidence links;
- classification and access rules;
- change history;
- review date and retention requirement.

## 6. Decision rights and segregation of duties

Ferdynand Marthing remains Project Owner and Central Project Lead for portfolio coordination and decision routing. This role does not confer statutory regulatory powers, public funding authority, land authority, procurement authority, independent assurance status or technical certification.

The following must be separately identified for each package:
- project sponsor and scope authority;
- competent government/legal/regulatory authority, where applicable;
- budget owner and funding approver;
- procurement and contract authority;
- technical design and acceptance authority;
- environmental/social and community safeguards authority;
- privacy and cybersecurity approval;
- independent assurance provider;
- operational owner and acceptance authority.

PMO, domain PICs and independent assurance provider remain TBD until formally appointed in writing. No person may approve their own work where separation of duties is required.

## 7. Mandatory non-inference rules

The following states must be evidenced independently and must never be inferred from repository activity:
- government mandate or endorsement;
- public programme registration or approval;
- funding commitment, cash availability or disbursement;
- permits, land title, access rights or community consent;
- procurement approval, supplier selection or contract award;
- lawful data access, inter-agency integration or production credentials;
- technical certification, commissioning or operational acceptance.

A merged PR, green CI, completed milestone, dashboard indicator or uploaded document is not evidence of any of the above.

## 8. Change and conflict control

When two artefacts conflict:
1. Record the conflict and affected package identifiers.
2. Preserve both source versions and identify the more recent formally approved decision, if one exists.
3. Do not resolve legal, funding, safeguards or authority conflicts by editorial preference.
4. Refer the conflict to the competent authority and independent assurance as applicable.
5. Record the resolution, authority, evidence, effective date and affected documents.
6. Update linked artefacts through traceable pull requests.

Superseded documents must remain traceable and must not be silently deleted.

## 9. Repository workflow and approval controls

- Changes should be proposed through focused pull requests against `main`.
- Automated CI verifies only the checks implemented in the workflow.
- CI success is not independent review, policy adoption or authorization to implement.
- Draft documents remain proposed until the authorized governance process records approval.
- Independent review evidence must identify reviewer, competence, independence/conflict declaration, scope, date, findings and disposition.
- Repository administrators must separately configure and verify branch protection or rulesets. If the integration cannot read those settings, record them as unverified rather than enabled or disabled.
- No production secret, personal data, protected community information or sensitive government data should be committed to the repository.

## 10. Initial integration backlog

| Priority | Action | Required output | Owner |
|---|---|---|---|
| P0 | Reconcile current PR states and document versions | Verified repository index | PMO — TBD |
| P0 | Confirm document approval and review status | Approval/evidence register | Governance — TBD |
| P0 | Appoint independent assurance provider | Written appointment and independence declaration | Authorized appointing authority — TBD |
| P1 | Normalize package IDs across register, roadmap and WBS | Identifier crosswalk | PMO — TBD |
| P1 | Link dependencies to evidence and gate criteria | Traceability matrix | Domain PICs — TBD |
| P1 | Configure dashboard status vocabulary | Data dictionary and KPI contracts | Data/M&E PIC — TBD |
| P1 | Verify repository protection settings | Admin evidence record | Repository administrator — TBD |
| P2 | Pilot a document-only traceability review | Findings and remediation log | Independent assurance — TBD |

## 11. Approval and adoption register

| Item | Status |
|---|---|
| Project Owner / Central Project Lead | Ferdynand Marthing |
| PMO appointment | TBD |
| Domain PIC appointments | TBD |
| Government sponsor / competent authority | TBD; not asserted |
| Independent assurance provider | Not yet appointed |
| Repository administrator confirmation | Required |
| Architecture adoption authority and date | TBD |

**Control statement:** This document is a proposed architecture and document map. It does not authorize expenditure, procurement, construction, land access, data sharing, government integration, public representation or operations.
