# NRIAMP Executive Dashboard and KPI Monitoring Standard

**Status:** Proposed information and governance standard — implementation pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Dashboard / Data / Domain PICs:** TBD  
**Independent assurance:** Not yet appointed

## 1. Purpose and authority boundary

Define a consistent executive reporting layer for portfolio status, strategic outcomes, delivery progress, risk, safeguards, and data quality. The dashboard is a decision-support and reporting interface. It does not create project approval, legal authority, funding, procurement award, operational readiness, or permission to transact.

All indicators are evidence-linked. Where no verified source exists, display **Not reported**, **Not verified**, or **Not yet established**. Never substitute zero, green status, or an estimated value for missing evidence.

## 2. Intended audiences and access

Proposed audience classes:
- **Executive:** portfolio-level status, material decisions, exceptions, risk and trend summaries.
- **Program / project management:** approved scope, milestones, dependencies, actions and evidence within assigned scope.
- **Control functions:** authorized finance, legal, procurement, risk, safeguards, security and audit views.
- **Public:** only explicitly approved aggregate information and published documents.

Access must be granted through authenticated identity and server-side authorization. Enforce organization, project, dataset and field-level scope. Apply least privilege, default deny, separation of duties, session controls, access logging and periodic recertification. A hidden UI element is not an access control.

No role codes, user entitlements, PIC appointments or monetary limits are created here. All remain TBD pending written approval. Do not expose restricted financial, personal, security, community-grievance, supplier or infrastructure data in public views.

## 3. Executive dashboard information architecture

Recommended modules:
1. **Portfolio overview:** project count by lifecycle gate and evidence-backed status; geographic coverage with candidate/proposed/approved distinctions.
2. **Strategic outcomes:** outcome indicators grouped by resilience domain, baseline, target period, actual, trend and confidence.
3. **Delivery performance:** milestone adherence, schedule variance, scope changes, critical dependencies and overdue actions.
4. **Financial control:** proposed estimate, reviewed estimate, approved budget, commitments, invoices, verified disbursements and actual expenditure as distinct measures.
5. **Procurement and contracts:** sourcing pipeline, evaluation, award, executed contracts, delivery acceptance, variations and contract expiry.
6. **Risk and compliance:** material exposure, incidents, control deficiencies, compliance deadlines, treatment actions and risk acceptance decisions.
7. **Environmental, social and human-rights safeguards:** screening, consultation status, grievance/remedy aggregates, monitoring commitments and unresolved material issues.
8. **GIS and regional monitoring:** approved public layers, data freshness, source quality, spatial uncertainty and regional indicators.
9. **Governance and assurance:** gate decisions, approvals, independent review coverage, findings and remediation.
10. **Decision and action log:** decision required, accountable authority, due date, evidence pack, disposition and audit history.

Each module must show its reporting cut-off, last refresh, source coverage, missingness and any known limitations.

## 4. KPI definition and lifecycle

Every KPI must have a controlled definition record before it appears as an authoritative metric:
- KPI ID and stable name;
- Strategic objective and intended decision/use;
- Definition, calculation formula and numerator/denominator where applicable;
- Unit, directionality and aggregation method;
- Scope, population, geography and exclusions;
- Baseline value, baseline date and source;
- Target value, target period and approving authority;
- Actual value, measurement period and source record;
- Frequency, latency and expected refresh date;
- Data owner, steward, producer and validator;
- Quality dimensions, confidence and known limitations;
- Version, effective date, change rationale and approval state.

A KPI is not approved merely because it is present in code, a spreadsheet, or a dashboard. KPI definitions and targets require documented owner review and authorized approval. Until then, label them **Proposed**.

## 5. Status semantics

Use controlled states and separate them from performance:
- **Not established:** no approved definition or evidence basis.
- **Not reported:** expected report has not been submitted.
- **Pending validation:** submitted evidence awaits validation.
- **Verified:** source and validation requirements are met for the stated period.
- **Approved:** competent authority has approved the relevant decision or target.
- **On track / At risk / Off track:** only where an approved threshold and calculation exist.
- **Blocked / On hold:** supported by a recorded decision or documented blocker.
- **Closed:** closure evidence and authorized acceptance are recorded.

Do not infer “on track” from absence of a reported problem. Do not infer approval from a green indicator, elapsed time, CI pass, or data refresh.

## 6. Financial presentation rules

Never combine or net the following into a single available-funds figure:
- Public funds and appropriations;
- Government reserves and strategic stock;
- Private corporate funds and shareholder capital;
- Commercial inventory and working capital;
- Cooperative/member funds;
- Donor/restricted grant funds;
- Client or third-party assets in custody.

Present separate measures for estimate, forecast, proposed budget, approved budget, contract commitment, verified invoice, approved payment, bank-confirmed disbursement and accounting actual. Display currency, price base date, FX source/date, period, reconciliation status and restrictions. Unknown values remain null and are shown as unavailable, not zero. Public dashboard views must not expose confidential values or transaction-level data without specific release approval.

## 7. Data freshness and evidence display

Each displayed value must link to an evidence record or source reference accessible to the authorized audience. Show:
- Source owner and source type;
- Evidence date and reporting period;
- Ingestion/refresh timestamp;
- Validation status and validator;
- Quality/confidence flag;
- Revision history and superseded status.

A stale or failed feed must visibly change freshness status; it must not silently retain a green operational state. Record late, partial, corrected and restated submissions. Preserve the original value and the reason for revision.

## 8. Alerts and escalation

Alerts require approved thresholds, ownership, severity, response time and escalation route. Until these are approved, use informational flags rather than invented red/amber/green limits. Alert logic must be testable, versioned and auditable. Avoid duplicate alerts and provide acknowledgement, assignment, resolution evidence and reopening history.

## 9. Accessibility, usability and localization

The dashboard should support responsive desktop/tablet/mobile layouts, readable typography, keyboard navigation, accessible contrast, text alternatives for charts, consistent units and clear date/time zones. Charts must not rely on color alone. Provide a tabular equivalent for key metrics and explain denominators and missing data. Localization must preserve numeric precision, currency, date and unit meaning; translation must not change metric definitions.

## 10. Auditability and change control

Log user, timestamp, action, record ID, prior/new value, reason, source and approval reference for material changes. Protect logs against unauthorized alteration. Dashboard calculations, filters, exports and report versions must be reproducible. Any change to KPI formula, target, source, threshold, aggregation or access policy requires impact assessment, review, approval and versioning.

## 11. Release and acceptance gates

Before production release:
1. Approve dashboard scope, audience and data classification.
2. Appoint data owners/stewards and operational PICs in writing.
3. Approve KPI catalogue, formulas, targets and thresholds.
4. Verify authoritative sources, licenses and lawful processing basis.
5. Complete data quality profiling and reconciliation.
6. Implement server-side authorization and negative access tests.
7. Complete privacy, cybersecurity, legal and safeguards review.
8. Validate calculations independently and test stale/missing/late data behavior.
9. Test accessibility, localization, export controls and audit logging.
10. Obtain independent assurance and documented release approval.

A code merge, successful CI run, mock dataset or prototype is not evidence that these gates have been satisfied. No live feed, external system connection, public release or production deployment is authorized by this standard.
