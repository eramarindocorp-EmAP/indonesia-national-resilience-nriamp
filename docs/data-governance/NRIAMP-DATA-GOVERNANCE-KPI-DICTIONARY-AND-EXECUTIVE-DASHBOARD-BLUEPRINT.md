# NRIAMP Data Governance, KPI Dictionary and Executive Dashboard Blueprint

**Status:** Proposed data governance and dashboard blueprint — adoption and deployment pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**PMO / Data Owner / Domain PICs:** TBD  
**Independent assurance provider:** Not yet appointed  
**Planning horizon:** 2027–2045

## 1. Purpose and boundaries

This blueprint defines a proposed common approach for data ownership, quality, lineage, KPI definitions, reporting, access control and executive dashboard design for NRIAMP. It is intended to make programme reporting traceable, comparable and auditable across candidate initiatives.

This is a design document, not evidence that a data platform, dashboard, inter-agency integration or production system is deployed. It does not establish government mandate, public data access, funding, permits, land rights, community consent, procurement award or operational readiness. Eramarindo Corporation is a proposed private-sector partner, not a government authority.

No sensitive government, personal, health, financial-account, security-sensitive or community-grievance data may be collected, transferred or integrated without a verified lawful basis, competent authorization, privacy/security review and approved data-sharing instrument.

## 2. Data governance principles

1. **Purpose limitation:** collect and process data only for a documented, authorized purpose.
2. **Lawfulness and authority:** identify the legal basis, data controller/owner and authorized users before processing.
3. **Data minimization:** collect the least data needed; prefer aggregate or de-identified data for portfolio reporting.
4. **Accountability:** every dataset and KPI has a named owner and steward once appointed.
5. **Traceability:** retain source, timestamp, transformation, version and validation evidence.
6. **Quality before display:** incomplete, stale, disputed or unverified values must be visibly labelled.
7. **Security by design:** apply classification, least privilege, encryption, logging, retention and incident response.
8. **Human oversight:** automated scores and dashboards support decisions; they do not replace authorized decision-makers.
9. **Segregation:** public funds, government reserves, commercial inventory, cooperative accounts and private funds remain distinct.
10. **Independent assurance:** critical controls and reported outcomes are subject to independent review separate from delivery.

## 3. Governance roles and responsibilities

| Role | Primary responsibility | Current status |
|---|---|---|
| Project Owner / Central Project Lead | Portfolio coordination, decision routing and executive oversight within delegated remit | Ferdynand Marthing |
| Data Governance Council | Approves data policies, definitions, exceptions and cross-domain standards | Not appointed |
| PMO | Maintains portfolio register, reporting calendar and decision traceability | TBD |
| Data Owner | Accountable for a defined dataset, purpose, access and quality | TBD per dataset |
| Data Steward | Maintains metadata, quality rules, lineage and issue resolution | TBD |
| KPI Owner | Owns KPI meaning, target rationale and interpretation | TBD per KPI |
| Data Custodian / Platform Operator | Operates storage, backup, access and technical controls | TBD |
| Privacy / Legal Lead | Reviews lawful basis, notices, sharing, retention and rights | TBD |
| Cybersecurity Lead | Reviews threat model, access, encryption, logging and response | TBD |
| Independent Assurance | Independently tests control design and evidence | Not yet appointed |
| Competent Government Authority | Authorizes any public-sector data access or integration within its remit | TBD by initiative |

No role is assumed appointed by this document. The Project Owner does not automatically become data controller, statutory data authority, privacy officer, independent auditor or system operator.

## 4. Data classification and handling

| Class | Description | Minimum handling |
|---|---|---|
| Public | Approved for public release | Publication review, accuracy and version control |
| Internal | Routine non-public corporate/project information | Authenticated access, least privilege and retention controls |
| Confidential | Commercial, financial, contractual or sensitive operational information | Need-to-know access, encryption, access logging and approved sharing |
| Restricted | Personal, sensitive community, security-sensitive or legally protected information | Explicit lawful basis, strict role access, enhanced encryption, audit, minimization and approved retention/deletion |

Classification must be assigned by an authorized owner. If uncertain, treat data at the higher plausible sensitivity until reviewed. Do not put restricted data, credentials, secrets or raw personal information into source control, public dashboards or general-purpose analytics.

## 5. Dataset register and metadata contract

Each dataset should have a record containing:

| Field | Required description |
|---|---|
| Dataset ID | Stable unique identifier |
| Name and domain | Clear business name and responsible domain |
| Purpose | Authorized purpose and intended use |
| Owner / steward | Named accountable roles; TBD until appointed |
| Source system | Authoritative source and source owner |
| Legal basis / authority | Legal basis and approval reference, where required |
| Classification | Public / Internal / Confidential / Restricted |
| Geography and grain | Spatial scope and row-level unit |
| Refresh frequency | Expected update interval |
| Effective time / recorded time | Distinguish when a fact applied from when it was recorded |
| Schema and version | Data contract version |
| Quality rules | Validity, completeness, uniqueness, consistency and timeliness |
| Lineage | Source-to-report transformations |
| Retention | Approved retention and disposal schedule |
| Access groups | Authorized roles and purpose |
| Sharing restrictions | Contractual, statutory and consent restrictions |
| Last validation | Date, method, result and verifier |
| Status | Proposed / approved / active / suspended / retired |

A dataset must not be marked active until its owner, purpose, source, classification, lawful basis, access model, retention and quality controls are documented and approved.

## 6. Data quality framework

| Dimension | Definition | Example test |
|---|---|---|
| Completeness | Required fields and expected records are present | Required-field null rate |
| Validity | Values conform to schema and allowed ranges | Type, range and domain checks |
| Accuracy | Values represent the underlying real-world fact | Reconcile to authoritative evidence |
| Consistency | Same concept agrees across systems and periods | Cross-system and cross-period checks |
| Uniqueness | Duplicate records are controlled | Duplicate key rate |
| Timeliness | Data arrives within the approved service window | Age since source update |
| Integrity | Data is protected from unauthorized change | Hash, audit and change-log checks |
| Lineage | Transformations and sources can be reproduced | Trace report value to source |

Each quality rule must specify dataset, field, threshold, severity, test method, owner, frequency, exception process and remediation SLA. Thresholds must be adopted by the data owner; do not invent baseline pass rates.

Recommended issue states: Open, Investigating, Remediation, Exception Requested, Validated, Closed, Reopened. Critical quality failures that could mislead a statutory, safety, funding or rights-related decision must trigger a reporting hold.

## 7. KPI design contract

Every KPI must have a controlled dictionary entry before dashboard publication.

Required fields:
- KPI ID and name;
- strategic objective and outcome linkage;
- definition and interpretation;
- numerator and denominator, where applicable;
- unit and direction of improvement;
- inclusion/exclusion rules;
- disaggregation and aggregation rules;
- baseline value, period and source;
- target value, period and approving authority;
- source dataset and data owner;
- calculation logic and version;
- reporting frequency and publication lag;
- quality threshold and validation status;
- limitations, assumptions and known bias;
- accountable KPI owner;
- approval and review date.

A KPI must not display a target as approved unless the competent authority has formally approved it. Missing baselines and targets must remain Not assessed or TBD. Do not convert missing values to zero.

## 8. Proposed KPI dictionary

The following are candidate indicators, not approved targets or claims of actual performance. Definitions and calculation contracts must be finalized with domain owners before implementation.

| KPI ID | Candidate indicator | Proposed calculation / interpretation | Minimum evidence |
|---|---|---|---|
| GOV-01 | Decision traceability | Decisions with authority, date and evidence reference / decisions sampled | Decision register and source records |
| GOV-02 | Open governance actions | Count of overdue actions by severity and owner | Action register with due dates |
| PMO-01 | Gate evidence completeness | Required evidence items validated / required evidence items for the gate | Gate evidence register |
| PMO-02 | Stage-gate cycle time | Elapsed time between valid submission and formal decision | Timestamped gate records |
| RSK-01 | Critical open risks | Count of active critical risks and mandatory holds | Risk register and hold log |
| RSK-02 | Overdue risk treatments | Open treatment actions past due date / open treatment actions | Risk treatment register |
| FIN-01 | Funding verification coverage | Packages with verified funding evidence / packages requiring funding verification | Approved budget and source verification |
| FIN-02 | Financial reconciliation status | Reconciled amount / amount in scope, reported separately by fund category | Ledger and reconciliation evidence |
| PROC-01 | Procurement control completeness | Required procurement controls evidenced / applicable controls | Procurement evidence register |
| PROC-02 | Supplier due diligence coverage | Suppliers with completed required due diligence / suppliers in scope | Approved supplier due diligence records |
| TECH-01 | Technical acceptance coverage | Deliverables formally accepted / deliverables submitted for acceptance | Test and acceptance records |
| ENV-01 | Environmental mitigation closure | Verified mitigation actions closed / actions due | Approved environmental plans and verification |
| SOC-01 | Grievance response timeliness | Cases responded to within approved service standard / eligible cases | Protected grievance system; aggregate reporting only |
| SOC-02 | Remedy completion | Remedies independently verified complete / remedies due | Confidential remedy records and verification |
| CYB-01 | Critical security findings | Count of unresolved critical security findings | Security assessment and remediation log |
| CYB-02 | Recovery exercise completion | Required exercises completed and evidenced / exercises scheduled | Exercise reports and corrective actions |
| OPS-01 | Operational readiness evidence | Required operational controls validated / controls applicable at gate | O&M, workforce, safety and continuity records |
| M&E-01 | KPI data quality pass rate | KPI values passing approved quality checks / KPI values tested | Data quality test results |
| M&E-02 | Reporting timeliness | Reports issued within approved calendar / reports due | Publication and approval timestamps |

Do not publish sensitive grievance case details, personal data, security vulnerabilities or commercially restricted information in executive KPI views.

## 9. KPI calculation and version control

- Calculations must be reproducible from a documented source and version.
- Numerator and denominator must use the same defined population and reporting period.
- Restatements must retain prior values, reasons, approver and effective date.
- Changes to definitions, exclusions, sources or calculation logic require version increment and impact assessment.
- Comparisons across periods require stable definitions or a documented bridge.
- Small-number suppression or aggregation must be used where disclosure could identify individuals or vulnerable communities.
- Targets require a documented approving authority; analysts cannot approve their own targets.
- Estimates, forecasts and observed results must be labelled distinctly.

## 10. Executive dashboard information architecture

### A. Portfolio overview
- Candidate initiative count by lifecycle state.
- Gate distribution: planned, assessed, formally approved, funded and verified, contracted, implementation, accepted, operational, suspended or closed.
- Evidence completeness and last validation.
- Critical open risks, stop-work holds and overdue actions.
- Reporting period and data freshness.

### B. Strategic outcome view
- Approved objectives and outcome indicators.
- Baselines and targets only where formally approved.
- Actual, forecast and variance displayed separately.
- Confidence and source-quality labels.

### C. Delivery and dependency view
- Milestone status and schedule variance.
- Critical path and cross-domain dependencies.
- Change requests and decision aging.
- Work-package owner and next decision.

### D. Finance and procurement view
- Budget approved, funding verified, committed, contracted and paid shown as distinct states.
- Separate views by fund category and legal entity.
- No netting or commingling of public funds, government reserves, commercial inventory, cooperative accounts and private funds.
- Procurement stage, due diligence, conflicts and contract-control status.
- Restricted financial data limited to authorized roles.

### E. Safeguards and community view
- Aggregate engagement progress and grievance process metrics.
- Remedy status and unresolved systemic issues.
- No names, case narratives, precise sensitive locations or personal identifiers in executive views.
- No KPI can imply community consent from meeting attendance or document counts.

### F. Risk, cyber and continuity view
- Critical/high risks and active holds.
- Unresolved audit and assurance findings.
- Security incidents by approved aggregation level.
- Recovery test status and corrective actions.

### G. Evidence and assurance view
- Evidence freshness, completeness and verification status.
- Independent review status, findings and closure evidence.
- Clear distinction between self-assessment, management validation and independent assurance.

## 11. Status vocabulary and visual semantics

Use explicit status labels:
- Not assessed
- Evidence unavailable
- Draft / Proposed
- Under review
- Conditionally ready
- Ready for specified gate
- Approved by [authority] — with reference and date
- Funded and verified — with evidence reference
- In implementation
- Accepted
- Operational
- Suspended / On hold
- Closed / Withdrawn

Rules:
- Unknown is never green.
- Zero is used only when a validated count is genuinely zero.
- A PR merge or successful CI is not policy approval.
- A dashboard status is not a legal authorization.
- Every status has an as-of date, evidence link and accountable owner.
- Use text labels and accessible contrast; do not rely on color alone.

## 12. Technical architecture — logical, not deployed

Proposed logical flow:

1. Authorized source systems.
2. Controlled ingestion with source identity and timestamps.
3. Validation and quarantine for malformed or unauthorized records.
4. Curated domain datasets with lineage and versioning.
5. KPI calculation layer with approved definitions.
6. Role-filtered reporting and dashboard views.
7. Immutable or tamper-evident audit records for material access and changes.
8. Backup, recovery, monitoring and incident response.

Proposed design controls:
- API authentication and authorization with least privilege.
- Service-to-service identity and secret management outside source control.
- Encryption in transit and at rest, with managed key rotation.
- Row/column-level controls where sensitive data requires them.
- Segregated development, test and production environments.
- Data contracts and schema evolution checks.
- Reproducible transformations and controlled deployment.
- Audit logging that avoids storing secrets or unnecessary personal data.
- Backup retention and restoration tests.
- Data residency and cross-border transfer review where applicable.

No technology vendor, cloud region, production endpoint, integration or deployment is selected by this blueprint.

## 13. Access control and segregation

Access must be based on role, purpose, data classification and approved scope. Suggested access profiles:
- Executive portfolio viewer: approved aggregate indicators.
- PMO analyst: portfolio and milestone records within authorized scope.
- Domain owner: own domain data and KPI evidence.
- Finance role: authorized financial data by legal entity and fund category.
- Procurement role: authorized procurement records and conflicts workflow.
- Safeguards role: protected case systems; executive dashboards receive aggregate data only.
- Security/privacy role: controlled access to security and privacy evidence.
- Auditor/assurance: read-only, time-bound access to approved evidence.
- Platform administrator: technical access separated from business approval.

Access grants require request, owner approval, least privilege, expiry/review date and audit log. Privileged access must use stronger authentication and be reviewed periodically. Emergency access must be time-limited, justified and retrospectively reviewed.

## 14. Reporting calendar and service levels

Proposed planning cadence, subject to adoption:
- operational source updates: according to approved domain schedule;
- data quality monitoring: automated where feasible and reviewed by stewards;
- monthly PMO portfolio report: after data-owner validation;
- quarterly executive report: after KPI owner sign-off and governance review;
- annual outcome and assurance review: after independent evidence review;
- event-driven reporting: immediate escalation for critical incidents, mandatory holds or material data errors.

Each report must state its cut-off date, data freshness, coverage, exclusions, restatements, validation status and unresolved limitations.

## 15. Audit trail and evidence requirements

For each material data event, retain as appropriate:
- actor or service identity;
- timestamp;
- action and affected record identifier;
- source and destination;
- authorization decision;
- previous and new version reference or secure change hash;
- reason and approved change ticket;
- validation outcome;
- reviewer or approver;
- retention and disposal event.

Logs must be access-controlled and protected from unauthorized modification. Avoid copying raw sensitive content into logs. Retention periods must be set by legal and records-management review, not invented in this blueprint.

## 16. Exceptions, incidents and reporting holds

A KPI or dashboard element must be suspended, marked unavailable or accompanied by a prominent qualification when:
- source authority or lawful basis is unclear;
- data quality falls below its approved threshold;
- lineage or calculation cannot be reproduced;
- a material schema change invalidates prior interpretation;
- an incident compromises confidentiality, integrity or availability;
- the indicator could expose a person or vulnerable community;
- independent assurance identifies a critical reporting-control failure.

Exceptions require owner, reason, affected scope, risk assessment, compensating controls, expiry, approval and review. No exception can authorize unlawful processing or override statutory obligations.

## 17. Implementation work packages

| Work package | Deliverable | Entry criteria | Owner |
|---|---|---|---|
| DG-01 Governance | Data governance policy and RACI | Authorized sponsor and scope confirmed | Data Governance Council — TBD |
| DG-02 Inventory | Dataset and system inventory | Data owners appointed | Data Steward — TBD |
| DG-03 Classification | Classification and access matrix | Legal/privacy review | Data Owner / Privacy — TBD |
| DG-04 Quality | Data quality rules and issue workflow | Source and schema verified | Data Steward — TBD |
| DG-05 KPI | Approved KPI dictionary and calculation contracts | Outcome owners and authority identified | KPI Owners — TBD |
| DG-06 Architecture | Logical/physical design and threat model | Requirements and classification approved | Architecture / Security — TBD |
| DG-07 Dashboard | Role-based dashboard prototype | Approved KPI and access model | Product / Data Team — TBD |
| DG-08 Assurance | Independent data and reporting-control review | Reviewer appointed independently | Independent Assurance — TBD |
| DG-09 Pilot | Bounded pilot and evaluation | Lawful data access, owners and safeguards verified | PMO — TBD |
| DG-10 Operations | Runbooks, support, recovery and handover | Acceptance criteria and O&M owner approved | Operations — TBD |

No package is authorized to procure, ingest live sensitive data, connect public-sector systems or deploy production services solely by inclusion in this roadmap.

## 18. Acceptance criteria for a future dashboard release

A dashboard release may be considered for formal acceptance only when:
- its purpose, users and scope are approved;
- data owners, KPI owners and system operators are appointed;
- every displayed KPI has an approved dictionary entry;
- source authority and lawful basis are documented;
- data quality and lineage tests pass against adopted thresholds;
- access controls and role separation are tested;
- sensitive-data protection and disclosure controls are reviewed;
- audit logging, backup and recovery controls are tested;
- accessibility and usability checks are completed;
- user acceptance evidence is recorded;
- critical security, privacy and assurance findings are resolved or formally held;
- the authorized acceptance authority signs the decision record.

A successful build, demo, CI workflow or prototype does not satisfy these acceptance criteria by itself.

## 19. Approval and adoption register

| Item | Status |
|---|---|
| Project Owner / Central Project Lead | Ferdynand Marthing |
| Data Governance Council | Not appointed |
| PMO | TBD |
| Dataset owners and stewards | TBD |
| KPI owners | TBD |
| Privacy / Legal lead | TBD |
| Cybersecurity lead | TBD |
| Platform operator | TBD |
| Independent assurance provider | Not yet appointed |
| Competent government data authorities | TBD by initiative |
| Blueprint adoption authority and date | TBD |

## 20. Initial adoption actions

1. Appoint the data governance and PMO roles in writing.
2. Confirm portfolio scope, authorized purposes and data-controller/owner relationships.
3. Inventory candidate datasets without ingesting restricted data.
4. Approve classification, retention, access and sharing policies.
5. Confirm KPI owners, definitions, baselines and target authorities.
6. Build a non-production dashboard prototype using synthetic or approved non-sensitive data.
7. Validate lineage, quality, role access, audit and disclosure controls.
8. Commission independent assurance before any sensitive or production integration.
9. Run a bounded pilot only after all applicable legal, funding, safeguards and security gates are met.
10. Record adoption and release decisions with authority, evidence, conditions and date.

**Control statement:** This blueprint is a proposed data governance and dashboard design. It does not authorize data collection, data sharing, government-system integration, expenditure, procurement, production deployment or operations.
