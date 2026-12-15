# NRIAMP Project Lifecycle Workflow and Decision Record Standard

**Status:** Proposed workflow standard — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**PMO / Domain PICs:** TBD  
**Independent assurance:** Not yet appointed

## 1. Purpose and governing rules

Define the controlled workflow through which a candidate initiative may progress from intake to close-out. The workflow supports the existing project master register and G0–G7 lifecycle concept. It does not approve any project, site, funding, procurement, permit, concession or government mandate.

A lifecycle state is a recorded governance decision, not a visual label. No state transition occurs merely because time has passed, a document exists, CI succeeds or a dashboard is updated.

## 2. Proposed lifecycle stages

| Gate | Stage | Minimum evidence for decision |
|---|---|---|
| G0 | Intake and registration | Sponsor/source, problem statement, initial scope, classification, candidate status and conflict check |
| G1 | Strategic screening | Strategic fit, alternatives, initial stakeholder map, early legal and safeguards screen |
| G2 | Concept and options | Concept note, options analysis, dependencies, initial risk register and evidence plan |
| G3 | Feasibility and due diligence | Technical, commercial, financial, legal, GIS, environmental/social and human-rights due diligence appropriate to project |
| G4 | Investment and authorization readiness | Mature scope, estimate basis, funding-source evidence, affordability, procurement strategy, approvals and delegation evidence |
| G5 | Contracting and mobilization readiness | Lawful procurement outcome, executed agreements, permits/conditions, insurance, HSE, community safeguards and mobilization authorization |
| G6 | Delivery and operational acceptance | Verified milestones, quality, cost/schedule control, commissioning, asset acceptance, training and operating readiness |
| G7 | Close-out and benefits review | Final account, claims, asset/document handover, defects, audit findings, lessons learned and benefits review plan |

Gate evidence requirements must be tailored to project type and applicable law. G0–G7 labels are proposed framework states and do not establish any statutory or government approval process.

## 3. Gate decision outcomes

Use controlled outcomes:
- **Pass:** all mandatory criteria met with evidence and authorized decision.
- **Conditional pass:** only where policy permits, with explicit conditions, owner, due date and restriction on downstream activity.
- **Hold:** decision deferred pending specified evidence or event.
- **Return:** submission requires material revision.
- **Reject:** proposal does not proceed under the documented rationale.
- **Withdrawn:** sponsor formally withdraws the proposal.
- **Not assessed:** no gate review has occurred.

A conditional pass must not bypass legal, safety, human-rights, funding-owner or statutory prerequisites. A gate cannot waive mandatory requirements by wording alone.

## 4. Gate submission pack

Each submission should include:
- Project ID, current gate and requested decision;
- Sponsor and accountable owner;
- Scope, outcomes, alternatives and dependencies;
- Evidence index and source verification status;
- Technical and GIS basis;
- Cost estimate, funding category and financial maturity;
- Procurement and contract strategy;
- Risk, legal, compliance and safeguards assessments;
- Stakeholder consultation and grievance status where relevant;
- Data classification and security/privacy assessment;
- Decision options, recommendation and unresolved dissent;
- Required approvals and delegation evidence;
- Conditions, assumptions, exclusions and residual risks.

## 5. Decision record

Every gate or material exception decision must record:
- Unique decision ID and linked project/gate;
- Decision requested and decision taken;
- Decision authority and evidence of delegation;
- Meeting/date and participating roles;
- Conflict declarations, recusals and quorum where applicable;
- Criteria applied and evidence references;
- Rationale, alternatives and dissenting views;
- Conditions, owner, due date and verification method;
- Effective date, expiry/review date and next gate;
- Disclosure/classification and retention;
- Record author, validator and immutable audit reference.

Do not record a decision as approved if the approving authority or delegation evidence is unknown.

## 6. Authority and role separation

Project Owner / Central Project Lead provides central direction and portfolio oversight. Workstream PICs remain TBD until written appointment. Project sponsor, technical owner, finance approver, procurement authority, legal reviewer, safeguards reviewer, data owner and independent assurer are distinct functions where applicable.

No person may approve beyond their documented delegation. The existence of a central project lead does not confer legal authority over public institutions, public funds, third-party assets or statutory approvals. Independent assurance must remain separate from design, delivery and approval of the work being reviewed.

## 7. Funding and commercial gate controls

At each relevant gate, distinguish:
- Indicative estimate;
- Feasibility estimate;
- Proposed budget;
- Approved budget;
- Funding evidence / commitment;
- Executed contract commitment;
- Verified invoice;
- Approved payment;
- Bank-confirmed disbursement;
- Accounting actual and reconciled close-out.

Keep public funds, government reserves, private corporate funds, commercial inventory, cooperative/member funds, donor/restricted funds and third-party assets separately owned, accounted and reported. A project gate does not transfer ownership or authorize receipt, custody or disbursement.

## 8. Safeguards and no-go conditions

Screen environmental, social, human-rights, land tenure, labor, community, cultural heritage, health and safety risks early. Consultation records must capture purpose, affected stakeholders, information disclosed, accessibility, issues raised, responses and follow-up. Attendance is not proof of consent or support.

Pause the affected activity and escalate where credible evidence indicates serious unresolved harm, coercion, retaliation, forced displacement, unlawful land access, serious safety risk, fraud or unauthorized use of funds. Resume only after competent review and documented authorization.

## 9. Workflow and system behavior

A future workflow service should:
- Validate permitted transitions server-side;
- Require mandatory evidence and approvals before transition;
- Enforce role, organization, project and action scope;
- Prevent self-approval where separation is required;
- Record append-only decision and transition events;
- Support return, hold, conditional pass and rejection with reasons;
- Track conditions and overdue actions;
- Prevent deletion of approved decision history;
- Expose only authorized fields to each audience;
- Provide a complete audit export for authorized review.

No live workflow endpoint, production integration or transition permission is enabled by this document.

## 10. Change, appeal and supersession

Material changes to scope, site, funding, ownership, procurement strategy, schedule, safeguards or risk may require re-screening and gate reconsideration. Record the prior decision, changed evidence, impact assessment and new authority decision. Superseded decisions remain accessible to authorized auditors and are not silently overwritten.

## 11. Adoption and release criteria

Before operational adoption:
1. Approve gate criteria by project class.
2. Confirm decision authorities and delegation evidence.
3. Appoint workstream PICs in writing.
4. Approve evidence, records and retention rules.
5. Approve financial and procurement gate controls.
6. Complete legal, security, privacy and safeguards review.
7. Implement and test server-side transition enforcement.
8. Validate audit immutability and segregation of duties.
9. Appoint independent assurance and document its scope.
10. Obtain formal adoption and release authorization.

All named PICs, gate authorities, thresholds and independent reviewer appointments remain TBD until written approval.
