# NRIAMP Integrated Master Register and Traceability Control Standard

**Status:** Proposed register standard — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**PMO / register custodians / domain PICs:** TBD  
**Independent assurance provider:** Not yet appointed  
**Planning horizon:** 2027–2045

## 1. Purpose and authority boundary

This standard defines a common register architecture and traceability method for candidate NRIAMP initiatives. It links portfolio records to work packages, milestones, dependencies, risks, evidence, KPIs, decisions, funding, procurement and assurance.

It is a proposed management control, not evidence of government mandate, national programme approval, funding, permits, land rights, community consent, procurement award, public-sector data access or operational authority. Eramarindo Corporation is a proposed private-sector partner, not a government authority.

No register entry, dashboard state, milestone completion or repository merge independently authorizes expenditure, procurement, land access, data sharing, construction or operations.

## 2. Register architecture

| Register | Purpose | Primary key | Minimum relationship |
|---|---|---|---|
| Portfolio Master | Candidate initiative inventory and lifecycle status | Portfolio ID | Parent for all package records |
| Project / Package | Defined scope, location, outcomes and exclusions | Project ID | Links to portfolio and work packages |
| Work Breakdown Structure | Deliverables, activities and accountable roles | WBS ID | Links to project, milestone and evidence |
| Milestone | Baseline, forecast, actual and acceptance | Milestone ID | Links to WBS and decision |
| Dependency / Interface | Upstream/downstream dependencies and owners | Dependency ID | Links to packages, milestones and risks |
| Risk / Issue | Uncertainty, incidents, control gaps and treatments | Risk/Issue ID | Links to package, control, owner and decision |
| Evidence | Source, version, validation, owner and classification | Evidence ID | Supports gate, KPI, decision and assurance |
| KPI | Controlled definition, calculation and reporting | KPI ID | Links to source datasets and objective |
| Dataset | Data purpose, authority, owner, classification and lineage | Dataset ID | Supports KPIs and dashboard |
| Funding | Approved budget, source, restrictions and verification | Funding ID | Links to package and approval |
| Procurement / Contract | Procurement route, due diligence and contract lifecycle | Procurement ID | Links to package, funding and authority |
| Decision | Formal decision, authority, conditions and expiry | Decision ID | Links to gate, evidence and affected records |
| Assurance Finding | Independent finding, severity, response and closure | Finding ID | Links to scope, evidence and decision |
| Change | Scope, schedule, cost, design, source or control change | Change ID | Links to impacted records and approvals |

The PMO must maintain a controlled data dictionary and prohibit duplicate identifiers.

## 3. Identifier convention

Proposed pattern:

- Portfolio: `NRIAMP-PORT-[SEQUENCE]`
- Project: `NRIAMP-PRJ-[DOMAIN]-[REGION]-[SEQUENCE]`
- Work package: `NRIAMP-WP-[PROJECT-CODE]-[SEQUENCE]`
- Evidence: `NRIAMP-EVD-[PROJECT-CODE]-[SEQUENCE]`
- Risk / issue: `NRIAMP-RSK-[PROJECT-CODE]-[SEQUENCE]` / `NRIAMP-ISS-[PROJECT-CODE]-[SEQUENCE]`
- Decision: `NRIAMP-DEC-[PROJECT-CODE]-[SEQUENCE]`
- KPI: `NRIAMP-KPI-[DOMAIN]-[SEQUENCE]`

These are proposed patterns only. They must be adopted, uniqueness-checked and assigned by the appointed register custodian before use in controlled project records. Do not invent live project IDs.

## 4. Common record contract

Every register record must include, where applicable:
- stable ID and record type;
- title, description, scope and parent record;
- lifecycle and approval status;
- accountable owner and responsible contributor;
- source reference and evidence links;
- data classification and access group;
- created, updated, effective and review timestamps;
- version and change history;
- dependencies and related risks/issues;
- decision authority and decision reference;
- conditions, expiry and escalation trigger;
- validation state and verifier;
- retention and disposition category.

Use explicit null states: TBD, Not assessed, Evidence unavailable, Not applicable with rationale, Pending validation. Never convert unknown information to zero, green, approved or complete.

## 5. Lifecycle state model

The following states are distinct and must not be conflated:

1. Candidate / Planned
2. Intake assessed
3. Mandate and scope verified
4. Feasibility under assessment
5. Ready for specified gate
6. Formally approved for specified scope
7. Funding approved
8. Funding independently verified and available
9. Procurement authorized
10. Contracted
11. Implementation authorized
12. In implementation
13. Technically accepted
14. Operationally accepted
15. Operational
16. Suspended / On hold
17. Closed / Withdrawn

A package may only advance when the applicable gate evidence and formal decision are recorded. “Approved” must identify the approving authority, legal/delegated basis, scope, conditions, date and expiry. Funding approval and funding availability are separate states.

## 6. Stage-gate traceability

| Gate | Required register links | Required decision record |
|---|---|---|
| G0 Concept intake | Portfolio, project, stakeholder and initial risk | Intake acceptance or return |
| G1 Mandate and strategic fit | Authority, legal basis, scope, exclusions | Mandate/scope decision |
| G2 Need and stakeholder validation | Baseline, data, stakeholder, land/rights and grievance | Validation decision and unresolved concerns |
| G3 Options and pre-feasibility | Alternatives, dependency, initial cost and risk | Option selection / return / hold |
| G4 Feasibility and safeguards | Technical, legal, environmental/social, human-rights, cyber and cost evidence | Feasibility and safeguards decision |
| G5 Funding and procurement readiness | Funding, budget, procurement, supplier and contract controls | Funding and procurement authorization |
| G6 Controlled delivery and acceptance | Contract, permits, HSE, change, test and assurance findings | Notice to proceed and acceptance decisions |
| G7 Operations and transition | O&M, workforce, recovery, asset/data handover and residual risk | Operational acceptance and handover |

A single portfolio-wide score cannot replace package-specific evidence and decisions.

## 7. Evidence relationship and verification states

Evidence status vocabulary:
- Expected
- Submitted
- Source identified
- Authenticity checked
- Content validated
- Accepted for specified gate
- Superseded
- Rejected
- Expired
- Restricted / access controlled

Evidence metadata must include source, custodian, date, version, method, scope, classification, verification result, limitations and reviewer. A file upload is not proof of authenticity or acceptance.

Evidence used for funding, land, permit, consent, legal, technical acceptance or operational readiness must be validated by a competent authorized person. Independent assurance must retain its own workpapers and conclusions.

## 8. Funding and procurement controls

Funding records must distinguish:
- proposed;
- budget requested;
- budget approved;
- funding source verified;
- funds available for intended use;
- committed;
- contracted;
- disbursed;
- reconciled;
- returned or closed.

Maintain separate ledgers and access controls for public funds, government reserves, commercial inventory, cooperative accounts and private funds. No netting, commingling or implied availability.

Procurement records must identify procurement authority, approved method, competition record, conflict declarations, supplier due diligence, evaluation evidence, award decision, contract, variations and acceptance. The register does not authorize a procurement action.

## 9. Change control and data lineage

Every material change must record:
- change ID, requester and reason;
- affected project, package, milestone, KPI, dataset, risk and decision IDs;
- old and proposed values;
- schedule, cost, legal, safeguards, security and operational impact;
- required consultation and approvals;
- evidence and independent review where required;
- decision, effective date and implementation verification.

Do not overwrite historical actuals, approved baselines or prior decisions. Preserve version history and restatement reasons.

## 10. Reconciliation and reporting controls

The PMO should conduct periodic reconciliation across:
- Portfolio Master ↔ Project / Package ↔ WBS;
- WBS ↔ Milestones ↔ Dependencies;
- Risks / Issues ↔ Treatments ↔ Hold decisions;
- Evidence ↔ Gate decisions ↔ Assurance findings;
- Datasets ↔ KPI definitions ↔ Dashboard outputs;
- Funding ↔ Procurement ↔ Contract ↔ Disbursement ↔ Reconciliation.

Every reconciliation must show cut-off date, scope, records tested, exceptions, owner and sign-off. Report completeness and known limitations. No missing record may be treated as a clean result.

## 11. Access, privacy and records management

- Apply least privilege and role-based access.
- Use aggregate or synthetic data for broad executive reporting.
- Keep restricted personal, community, financial and security data out of public repositories and general dashboards.
- Document lawful basis, purpose, retention, sharing and deletion before processing.
- Maintain access and change logs.
- Use approved retention schedules; this document does not invent retention periods.
- Suspend sharing when authority, consent, classification or security controls are uncertain.

## 12. Register quality controls

Minimum automated and manual checks:
- unique primary keys;
- valid parent/child relationships;
- required fields by record type and lifecycle state;
- valid status transitions;
- no approval without authority reference;
- no funded/contracted/operational status without the corresponding evidence;
- no closed risk or assurance finding without closure evidence;
- no KPI without dictionary version and source lineage;
- no restricted dataset without classification and access owner;
- no stale or expired evidence represented as current.

Quality failures must create an issue and, where material, a reporting or progression hold.

## 13. Governance and segregation of duties

Ferdynand Marthing remains Project Owner and Central Project Lead for portfolio coordination and decision routing within delegated remit. This does not confer statutory authority, public funding authority, procurement authority, land authority, data-controller status or independent assurance status.

PMO, register custodians and domain PICs remain TBD until appointed in writing. Independent assurance provider is not yet appointed. A register owner cannot self-validate a control where independent validation is required.

## 14. Adoption and implementation sequence

1. Approve this standard through the authorized governance process.
2. Appoint PMO, register custodians, data owners and domain PICs.
3. Confirm identifier policy and master data dictionary.
4. Reconcile existing documents and register schemas.
5. Establish controlled access, evidence and decision registers.
6. Pilot with synthetic or approved non-sensitive data.
7. Test validation, reconciliation, exception and audit controls.
8. Commission independent assurance.
9. Record adoption decision and effective date.
10. Only then consider controlled operational use within lawful authority.

## 15. Approval register

| Item | Status |
|---|---|
| Project Owner / Central Project Lead | Ferdynand Marthing |
| PMO | TBD |
| Register custodian | TBD |
| Data governance owner | TBD |
| Domain PICs | TBD |
| Legal / funding / procurement authorities | TBD by package |
| Independent assurance provider | Not yet appointed |
| Adoption authority and effective date | TBD |

**Control statement:** This is a proposed integrated register standard. It does not authorize expenditure, procurement, land access, data sharing, government integration, public representation, construction or operations.
