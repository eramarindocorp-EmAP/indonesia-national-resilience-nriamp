# NRIAMP Lifecycle and Stage-Gate Standard

**Document status:** Proposed framework — not yet adopted as an approval policy  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Workstream PICs:** TBD  
**Independent assurance:** Reviewer appointment pending  
**Lifecycle:** Concept through closure and benefits review

## 1. Purpose

Provide a consistent decision framework for moving a project from an initial concept to a verified, authorized, funded, delivered, operated, and closed outcome. A gate is a formal decision point supported by evidence. Completing a study or passing a technical checklist does not itself create statutory approval, land rights, funding, procurement authority, or permission to start construction.

The proposed G0–G7 model below is a governance design for review. It is not yet wired into the production API or dashboard and must not be treated as an approved delegation of authority.

## 2. Lifecycle map

| Gate | Stage | Decision question | Minimum exit evidence | Default outcome if incomplete |
|---|---|---|---|---|
| G0 | Concept registration | Is the concept sufficiently described to enter controlled assessment? | Unique ID, problem statement, intended outcomes, initial sponsor/owner fields, candidate geography, exclusions, initial risk screen | Return for completion or hold at G0 |
| G1 | Strategic alignment | Does the concept align with the approved NRIAMP strategy and avoid duplication? | Strategic alignment note, program linkage, alternatives scan, stakeholder map, preliminary legal/authority screen | Hold / revise / reject |
| G2 | Pre-feasibility | Is there a credible option worth detailed study? | Options analysis, demand/need evidence, site alternatives, preliminary technical and environmental/social screening, order-of-magnitude estimate with basis, key risks | Hold / revise / reject |
| G3 | Feasibility and safeguards | Is the preferred option technically, commercially, financially, legally, and environmentally/socially feasible? | Feasibility study, independent technical review as appropriate, land/rights due diligence, E&S assessment and consultation record, risk register, cost/schedule range, implementation options | Hold until evidence complete; no automatic pass |
| G4 | Investment and authority readiness | Are the investment case, lawful authority, funding structure, and approvals sufficiently evidenced for a commitment decision? | Bankable business case where applicable, verified funding source and lawful owner, financing terms, affordability and sensitivity analysis, legal opinions/permits/approvals as applicable, procurement strategy, risk allocation, decision authority record | No commitment; return / hold / reject |
| G5 | Implementation readiness | Are contracts, design, permits, safeguards, controls, and delivery arrangements ready to proceed? | Approved design and scope baseline, valid permits/land access, procurement outcome and executed contract where required, insurance/HSE/quality plans, safeguards commitments, budget authorization, mobilization readiness, independent readiness review | No notice to proceed; hold |
| G6 | Delivery, commissioning and handover | Has delivery met contract, technical, safety, quality, and acceptance requirements? | Verified progress, inspection/test records, defects register, commissioning results, as-built records, asset register, operator training, handover certificate, final account evidence | Do not accept or capitalize until resolved |
| G7 | Operations, benefits and closure | Are service outcomes sustained and obligations closed responsibly? | Operational KPIs, maintenance and lifecycle plan, benefits review, environmental/social commitments monitoring, final audit, claims/contract closure, records archive, lessons learned, closure approval | Keep open with corrective action or controlled closure |

## 3. Gate decision outcomes

Each gate decision must be one of:
- **Pass:** all mandatory criteria met; next gate may begin within the approved scope.
- **Pass with conditions:** limited, explicit conditions with owners, due dates, and a rule preventing prohibited downstream action until conditions are closed.
- **Hold:** evidence incomplete or risk unresolved; project remains at the current gate.
- **Return for revision:** material changes required; prior submission remains in history.
- **Reject:** proposal is not accepted; rationale and appeal/re-submission conditions are recorded.
- **Withdrawn:** sponsor formally withdraws the proposal; obligations and records are retained.

No silence, elapsed time, dashboard edit, CI pass, or budget entry is a gate approval.

## 4. Mandatory gate record

Every gate submission and decision must contain:
1. Project ID and immutable submission/version ID;
2. Current gate and requested next gate;
3. Submission owner and submitting organization;
4. Criteria checklist with evidence IDs and evidence versions;
5. Technical, legal, financial, procurement, security, and E&S review findings as relevant;
6. Conflicts-of-interest declarations and segregation-of-duties checks;
7. Decision outcome, rationale, conditions, and dissenting opinions where recorded;
8. Decision-maker identity, organization, delegated authority reference, and validity period;
9. Timestamp, effective date, and next review date;
10. Audit event and immutable linkage to the prior gate record.

A person may not approve their own submission where policy or risk requires independent review. A reviewer may not exceed their documented professional mandate or delegation.

## 5. Minimum cross-cutting workstreams

| Workstream | Minimum evidence across lifecycle |
|---|---|
| Strategic / program | Alignment, outcomes, dependencies, duplication and portfolio priority |
| Technical / engineering | Options, design maturity, standards, constructability, testing and acceptance |
| Commercial / finance | Estimate basis, affordability, funding source, cash flow, risk allocation, commitments and reconciliation |
| Legal / compliance | Entity capacity, authority, permits, land/rights, contract legality and regulatory obligations |
| Environment / social / human rights | Screening, impact assessment as required, meaningful consultation, grievance process, mitigation and monitoring |
| Security / resilience | Threat and vulnerability assessment, continuity, critical dependencies, access and incident controls |
| Procurement / supply chain | Procurement strategy, competition, conflicts, vendor due diligence, contract, receipt and payment segregation |
| Operations / asset management | Operator, service levels, maintenance, lifecycle cost, spares, training and handover |
| Data / reporting | Baseline, KPI definitions, evidence lineage, data quality, reporting and records retention |
| Independent assurance | Risk-based independent review at defined gates; reviewer competence and independence recorded |

PICs for these workstreams remain TBD until formal appointment. This table defines evidence domains, not assigned personnel or decision authority.

## 6. Financial commitment and procurement controls

- A gate pass is not a payment instruction.
- A project estimate is not a budget appropriation or available cash.
- Funding must be traced to its lawful owner, instrument, account, restrictions, and verified availability.
- Public funds, government reserves, private corporate funds, commercial inventory, cooperative accounts, and donor funds remain separate.
- Requisition, specification, evaluation, award, contract administration, receipt, invoice approval, and payment must have appropriate segregation of duties.
- No procurement award or contract execution is inferred from a dashboard status.
- No disbursement may occur solely because a gate was passed or code was merged.

## 7. Change control and re-gating

A material change in scope, location, sponsor, ownership, cost, schedule, technology, funding source, risk profile, safeguards impact, or legal basis triggers documented change assessment. The change authority determines whether prior gate evidence remains valid or whether the project must return to an earlier gate.

Baseline changes preserve the prior version, rationale, approval record, and impact analysis. No user may overwrite gate history or erase a prior decision.

## 8. Exceptions and escalation

An exception request must identify the requirement, rationale, affected project, risk, compensating controls, duration, accountable owner, approving authority, and independent review requirement. Exceptions cannot waive statutory requirements, legal rights, public procurement rules, safety obligations, human-rights safeguards, or lawful fund-owner controls.

Critical safety, integrity, fraud, human-rights, cybersecurity, or environmental/social concerns trigger immediate hold and escalation through the authorized incident/governance channel. Do not continue to the next gate while a stop condition remains unresolved.

## 9. Stop conditions

A project must be held when any of the following applies:
- identity of the sponsor, lawful owner, or decision authority cannot be verified;
- required legal approval, permit, land/right, or concession is absent;
- funding source, lawful owner, restrictions, or availability cannot be verified before commitment;
- material feasibility, safety, security, human-rights, or E&S risks remain unmanaged;
- consultation or grievance commitments required for the project are incomplete;
- procurement integrity, conflict-of-interest, or segregation-of-duties failure is unresolved;
- evidence is materially inconsistent, falsified, expired, or unauthenticated;
- required independent assurance is missing or has an unresolved high-severity finding.

## 10. Portfolio reporting

Report the count and value of projects by gate only with explicit data-quality and estimate-basis disclosures. Distinguish:
- candidate concepts from authorized projects;
- indicative estimates from approved budgets;
- proposed financing from committed facilities;
- committed amounts from verified disbursements;
- physical progress from accepted deliverables;
- commissioning from operational service;
- project completion from benefits realization.

Where estimates are missing, report coverage and missingness; do not impute zero or create false portfolio totals.

## 11. Implementation sequence

1. Obtain governance review and formal adoption of the proposed gate model.
2. Approve decision rights and delegation limits in a separate authority matrix.
3. Appoint workstream PICs and independent reviewers in writing; maintain conflict declarations.
4. Approve detailed criteria, evidence checklists, templates, and stage-specific review thresholds.
5. Implement versioned gate submission and decision records in the database and API.
6. Add positive and negative integration tests for each gate and incompatible duty.
7. Validate dashboard labels and metrics against the approved state model.
8. Complete independent security, legal, privacy, safeguards, and operational assurance before production use.

Until those steps are complete, the existing G0 / ST-00 records remain initial planning concepts and no downstream gate is implied.
