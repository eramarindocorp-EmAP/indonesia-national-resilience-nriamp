# NRIAMP KPI Catalogue and Data Quality Register Template

**Status:** Template — definitions and data approvals pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**KPI owners / data stewards / validators:** TBD  
**Independent data assurance:** Not yet appointed

## 1. Purpose

Provide a controlled template for proposing, reviewing, validating and approving portfolio KPIs and their source data. This file contains no live project measurements, approved targets, financial values, personal data or operational claims.

## 2. KPI catalogue record

Create one record per KPI with these fields:

| Field | Required content |
|---|---|
| KPI ID | Stable unique identifier; issue only through controlled catalogue administration |
| KPI name | Concise, unambiguous name |
| Strategic objective | Approved objective reference; otherwise Proposed |
| Definition | Exact meaning, scope and exclusions |
| Formula | Reproducible calculation, including numerator and denominator |
| Unit / direction | Unit and whether higher/lower is better |
| Aggregation | Sum, weighted mean, ratio, median, count, or other justified method |
| Baseline | Value, period, date, source and validation status |
| Target | Value, target period, approval authority and decision reference |
| Actual | Value, period, source record and validation status |
| Geography / population | Administrative scope, population and inclusion/exclusion rules |
| Frequency | Measurement and reporting cadence |
| Data latency | Expected delay between event and availability |
| Owner / steward | Named accountable owner and custodian; TBD until appointed |
| Validator | Separate validation role; independent where material |
| Quality status | Completeness, validity, consistency, timeliness, uniqueness, accuracy |
| Confidence | Method and limitations; never a subjective unexplained score |
| Classification | Public, internal, confidential or restricted under approved policy |
| Version | Definition version, effective date and change history |
| Approval | Decision ID, approving authority, date and status |

## 3. Proposed KPI domains (not approved metrics)

The following are candidate domains only. They do not assert that data is currently available or that targets have been authorized.

### A. National and regional resilience
- Regional service continuity;
- Critical supply-chain disruption and recovery;
- Logistics accessibility and reliability;
- Energy and water service availability;
- Digital connectivity and service uptime.

### B. Food, agriculture and essential goods
- Production and yield by verified crop/area;
- Post-harvest loss and storage availability;
- Market access and distribution continuity;
- Essential-goods stock availability, with ownership and inventory category separated.

### C. Health and human development
- Access to essential health services;
- Essential medicine and cold-chain availability;
- Education and skills participation/completion;
- Workforce participation and verified placement outcomes.

### D. Infrastructure and delivery
- Approved milestone completion;
- Schedule variance against an approved baseline;
- Quality non-conformance and corrective action closure;
- Asset acceptance and operational readiness.

### E. Finance and commercial control
- Estimate maturity and variance;
- Approved budget utilization;
- Contract commitments;
- Invoice verification and reconciliation;
- Verified disbursement and actual expenditure.

These must be reported separately by lawful funding category. Do not combine public funds, government reserves, private corporate funds, cooperative funds, donor funds, commercial inventory or third-party assets.

### F. Governance, risk and safeguards
- Lifecycle gate evidence completeness;
- Open material risks and overdue treatments;
- Compliance obligations due/overdue;
- Independent assurance coverage and findings;
- Environmental/social commitments and remediation;
- Grievance handling and remedy performance, using privacy-preserving aggregates.

## 4. Data quality assessment

Assess each dataset against the following dimensions:
- **Completeness:** required fields and records present; missingness quantified.
- **Validity:** values conform to approved type, range, format and business rules.
- **Consistency:** same entity and period reconcile across authoritative sources.
- **Timeliness:** data arrives within the defined reporting and latency window.
- **Uniqueness:** duplicates and conflicting identifiers are detected.
- **Accuracy:** values agree with authoritative evidence or independently checked samples.
- **Lineage:** source, transformations, joins, filters and calculation versions are traceable.
- **Representativeness:** coverage and exclusions are suitable for the stated inference.
- **Security/privacy:** lawful basis, classification, minimization and access controls are documented.

Do not collapse these dimensions into one score unless the weighting and decision use are approved and disclosed. Record evidence, method, sample, assessor, date, limitations and remediation.

## 5. Data issue register

| Field | Description |
|---|---|
| Issue ID | Unique controlled identifier |
| Dataset / KPI | Affected source and metric |
| Issue type | Missing, invalid, duplicate, stale, inconsistent, lineage, access or other |
| Description | Reproducible statement of defect |
| Impact | Decision, reporting or compliance consequence |
| Severity | Approved severity scale; otherwise TBD |
| Owner | Accountable remediation owner; TBD until appointment |
| Action | Corrective and preventive action |
| Due date | Approved date |
| Status | Open / In progress / Pending validation / Closed |
| Evidence | Test output, source record or validation result |
| Closure validator | Person separate from implementer where material |
| Closed date | Date supported by closure evidence |

## 6. Validation and reconciliation rules

- Reconcile reporting totals to source systems and retain reconciliation evidence.
- Document joins, deduplication, filters, exclusions and late-arriving records.
- Preserve source values and transformation versions.
- Use null for unknown or unavailable values; do not silently coerce null to zero.
- Prevent double counting across regions, periods, projects and funding categories.
- Clearly distinguish estimates, forecasts, targets, actuals and verified outcomes.
- Record restatements and corrections without erasing prior published versions.
- For material KPIs, require independent recalculation or sample verification before external publication.

## 7. Publication and disclosure

Public outputs require documented data-owner and publication approval. Aggregate or suppress small cohorts where disclosure could identify individuals or expose sensitive communities, suppliers, infrastructure or security conditions. Do not publish personal records, beneficiary-level data, protected grievance information, precise sensitive coordinates, credentials or confidential commercial/financial information.

Every published chart or table must state its reporting period, source, unit, definition, update date, completeness and material limitations.

## 8. Change control and approval

Changes to KPI definitions, formulas, targets, data sources, aggregation, thresholds, classifications or publication rules require:
1. Change request and rationale;
2. Impact assessment on historical comparability and decisions;
3. Data owner and domain review;
4. Security/privacy/legal review where relevant;
5. Approval by the documented authority;
6. Version increment and effective date;
7. Regression tests and reconciliation;
8. Publication of change notes to affected audiences.

No KPI target, performance rating, data owner, PIC, threshold or approval is created by this template. All remain Proposed or TBD until formally approved.
