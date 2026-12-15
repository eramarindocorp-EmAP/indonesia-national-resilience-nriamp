# NRIAMP Cross-Domain Dependency and Interface Matrix

**Status:** Proposed governance and architecture control — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Domain owners / PICs:** TBD  
**Independent assurance:** Not yet appointed

## 1. Purpose

Define how NRIAMP's principal governance and delivery domains depend on one another, exchange controlled information and obtain approvals. This matrix is a design baseline, not evidence that any system, data exchange, institution or operational process is active.

## 2. Domain catalogue

| ID | Domain | Accountable PIC | Core outputs |
|---|---|---|---|
| D01 | Governance, PMO and portfolio control | TBD | Charter, register, stage-gate decisions, decision log |
| D02 | Legal, policy and regulatory authority | TBD | Mandate map, legal opinions, permits and approval register |
| D03 | Regional planning, GIS and data | TBD | Geodata catalogue, spatial evidence, regional baselines |
| D04 | Engineering and technology | TBD | Options, designs, specifications, technical assurance |
| D05 | Finance and budget control | TBD | Estimates, budgets, funding verification, reconciliations |
| D06 | Procurement and contract management | TBD | Procurement plans, evaluations, contracts, supplier records |
| D07 | Environment, social and human-rights safeguards | TBD | Impact assessments, mitigation plans, monitoring and remedy |
| D08 | Stakeholder and community engagement | TBD | Stakeholder register, consultation records, grievance status |
| D09 | Cybersecurity, privacy and continuity | TBD | Threat models, access controls, privacy assessments, recovery plans |
| D10 | Monitoring, evaluation, audit and assurance | TBD | KPI evidence, control tests, findings and independent opinions |

Ferdynand Marthing remains Project Owner and Central Project Lead. Domain PICs are not inferred from this register.

## 3. Dependency and interface matrix

| Producer | Consumer | Interface / handoff | Minimum control |
|---|---|---|---|
| D01 | All domains | Scope, baseline, decision and gate instructions | Versioned decision record and authority |
| D02 | D01, D04–D08 | Legal constraints, mandates, permits and obligations | Legal source, jurisdiction, validity and counsel review |
| D03 | D01, D04, D07, D10 | Geospatial layers, boundaries, baselines and metadata | Provenance, CRS, quality, sensitivity and access controls |
| D04 | D05, D06, D07, D09 | Design basis, quantities, specifications and hazards | Design review, lifecycle assumptions and hazard register |
| D05 | D01, D04, D06, D10 | Cost estimates, budget status, funding and actuals | Separate estimate/approval/funding/commitment/payment states |
| D06 | D04, D05, D07, D09 | Tender packages, supplier due diligence and contracts | Authority, competition, conflicts, safeguards and audit trail |
| D07 | D01, D04, D06, D08, D10 | Impact findings, mitigation, stop-work triggers | Qualified assessment, consultation and corrective-action tracking |
| D08 | D01, D02, D07, D10 | Consultation, consent where legally relevant, grievances | Accessible process, privacy, non-retaliation and documented response |
| D09 | All domains | Identity, classification, secure interfaces and incident escalation | Least privilege, threat model, logging and approved data sharing |
| D10 | D01 and all domains | KPI validation, control testing and assurance findings | Evidence independence, reproducibility and finding ownership |

## 4. Cross-domain control rules

1. No consumer domain may treat an unapproved producer record as an authoritative approval.
2. Every interface must identify data owner, purpose, lawful basis, classification, schema, frequency, retention and permitted recipients.
3. Data transfer must be minimized, authenticated, encrypted where appropriate and logged.
4. A data quality exception must be visible to downstream users; missing values must not be silently imputed as approved facts.
5. Financial data must preserve the distinction between estimate, proposal, approved budget, verified funding, commitment, disbursement and actual expenditure.
6. Geospatial data must preserve source, capture date, CRS, precision, limitations and sensitivity classification.
7. Community and human-rights information must be protected from unnecessary exposure; sensitive testimony and personal data do not belong in public repositories.
8. Security and privacy controls apply to manual exchanges as well as APIs.
9. Audit and assurance findings cannot be closed by the team that independently assesses its own work.
10. Material interface changes require impact assessment and change approval.

## 5. Interface contract template

Every proposed interface must document:

- Interface ID and name;
- Producer and consumer domains;
- Business purpose and permitted use;
- Named data owner and receiving custodian;
- Legal basis, authority and approval reference;
- Data classification and personal-data assessment;
- Field-level schema, units, identifiers and validation rules;
- Source system and provenance;
- Transfer method, authentication and encryption;
- Frequency, latency and service expectations;
- Error handling, reconciliation and retry rules;
- Audit events and retention period;
- Access review and revocation process;
- Incident notification and breach handling;
- Versioning, deprecation and rollback;
- Acceptance tests and accountable approvers.

No interface is active until its contract is approved and tested.

## 6. Dependency management

Maintain a dependency register with: dependency ID, upstream/downstream item, type, owner, required-by date, evidence, status, risk, mitigation, escalation route and decision reference. Classify dependencies as legal, data, technical, financial, procurement, safeguards, stakeholder, security or operational.

Use explicit states: proposed, assessed, approved, in progress, blocked, satisfied, waived by authorized decision, or retired. A waiver must identify authority, rationale, expiry and compensating controls.

## 7. Escalation and conflict resolution

Escalate unresolved cross-domain conflicts to the Central Project Lead for coordination and decision routing. Matters requiring statutory authority, independent technical judgment, legal advice, community remedy, financial approval or independent assurance must be referred to the competent authorized body or appointed independent reviewer. Central coordination does not replace those authorities.

## 8. Adoption gates

Before operational use, require:
- written appointment of domain PICs and data owners;
- approved authority and delegation matrix;
- approved data classification and sharing policy;
- approved interface contracts and schemas;
- tested access controls and audit logging;
- documented safeguards and privacy reviews;
- reconciliation and exception-handling procedures;
- independent assurance plan;
- version-controlled dependency and decision registers.

## 9. Current assignment register

| Role | Assignment |
|---|---|
| Project Owner | Ferdynand Marthing |
| Central Project Lead | Ferdynand Marthing |
| D01–D10 PICs | TBD |
| Data Protection / Privacy lead | TBD |
| Independent assurance provider | TBD |
| Legal approving authority | TBD |
| Interface approval authority | TBD |

**Control statement:** This matrix establishes proposed coordination rules only. It does not create legal authority, approve data sharing, activate integrations, establish funding or certify any domain as operational.
