# NRIAMP National Monitoring and Reporting Architecture

**Status:** Proposed target architecture — adoption and implementation pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Monitoring / Data / Regional Reporting PICs:** TBD  
**Independent data and reporting assurance:** Not yet appointed

## 1. Purpose and limits

Define a consistent architecture for monitoring portfolio delivery, regional indicators, lifecycle decisions, safeguards, risk, finance and operational performance. This document is a design standard only. It does not establish national-government authority, access to government systems, official national statistics, project funding, targets or verified outcomes.

NRIAMP is a proposed private-sector initiative and must not be represented as a government command system or official public-sector reporting platform without documented authorization.

## 2. Reporting principles

- Every metric has an approved definition, owner, source, unit, population, period and calculation.
- Distinguish verified actuals, estimates, forecasts, targets, scenarios and unverified submissions.
- Preserve provenance, transformations, versions and corrections.
- Do not infer causation from correlation or attribute national outcomes to a project without an evaluation design.
- Separate public, private, reserve, cooperative, donor, commercial and third-party financial information.
- Apply least privilege and data minimization.
- Publish only information approved for the intended audience.
- Unknown, missing, stale and not-applicable values are distinct states; unknown is never silently converted to zero.

## 3. Logical architecture

1. **Source systems:** approved project registers, GIS, finance, procurement, risk, safeguards, operational and external datasets.
2. **Ingestion gateway:** authenticated, purpose-limited, schema-validated and rate-limited interfaces.
3. **Quarantine and validation:** source checks, freshness, duplicates, completeness, reconciliation and exception handling.
4. **Canonical data layer:** versioned entities, controlled identifiers, reference data and lineage.
5. **Metric and rules layer:** approved KPI definitions, transformations, aggregation and status semantics.
6. **Reporting marts:** audience-specific, access-filtered and quality-labelled datasets.
7. **Presentation layer:** executive, portfolio, regional and domain views.
8. **Audit and observability:** access/export events, data-quality incidents, refresh history and decision references.

This is a logical architecture. No production service, connector, data feed or dashboard is authorized by this document.

## 4. Monitoring levels and audiences

Proposed reporting views:
- **Executive portfolio:** strategic outcomes, stage-gate status, material risks, decisions and dependencies.
- **Program/project:** scope, schedule, cost, procurement, delivery, evidence and open actions.
- **Regional:** approved geographic coverage, service/outcome indicators, data gaps and safeguards status.
- **Functional:** finance, procurement, engineering, HSE, security, legal, data quality and operations.
- **Public information:** only aggregate, verified and expressly approved disclosures.

Audience permissions must be documented. A senior title does not automatically grant access to restricted personal, financial, security or grievance records.

## 5. KPI catalogue and metric contract

Every KPI must define:
- Stable KPI ID, name and business purpose;
- Definition, formula and numerator/denominator;
- Unit, directionality and aggregation method;
- Population, geography and reporting period;
- Source system, source owner and evidence;
- Collection frequency, expected freshness and cutoff;
- Inclusion/exclusion rules and known limitations;
- Target/threshold authority and effective date, if approved;
- Quality status, validation and reconciliation;
- Version, change history and approval record.

Targets, baselines, thresholds and national comparisons remain TBD unless supported by authoritative evidence and approved methodology.

## 6. Status semantics

Use distinct states:
- **Verified:** evidence and required checks accepted for the stated purpose.
- **Submitted:** received but not yet validated.
- **Estimated:** calculated from disclosed assumptions.
- **Forecast:** forward-looking projection with scenario and date.
- **Stale:** older than the approved freshness limit.
- **Incomplete:** required fields or coverage are missing.
- **Disputed:** conflicting evidence or unresolved challenge.
- **Not applicable:** documented reason for non-applicability.
- **Unavailable:** source not received or not accessible.

Do not display a single green/red indicator without definition, date, scope and evidence status.

## 7. Data quality and reconciliation

Assess accuracy, completeness, consistency, timeliness, uniqueness, validity, lineage and representativeness. Compare source totals with receiving systems; document accepted tolerances and exceptions. Material finance, procurement, physical progress and outcome metrics require domain-specific reconciliation and sign-off.

A dashboard refresh is not business validation. A CI pass is not metric approval. A project report is not independent assurance.

## 8. Financial and performance reporting controls

Present separately:
- Estimate and forecast;
- Proposed and approved budget;
- Verified funding availability;
- Legal commitments;
- Invoices and accepted deliverables;
- Authorized payments and confirmed disbursements;
- Actual expenditure and reconciliation.

Identify fund owner, category, currency, reporting date, FX basis, source and reconciliation state. Never aggregate or net restricted categories in a way that obscures ownership or conditions.

## 9. Alerts and decision workflow

Alerts should identify rule, threshold authority, affected scope, source time, severity, recipient and required action. Alert acknowledgement does not resolve an issue. Material decisions must link to a decision record, responsible authority, evidence, dissent, conditions and review date.

## 10. Security, privacy and publication

Enforce identity, organization, project, dataset and action authorization server-side. Apply row/column restrictions, aggregation, export controls, retention, encryption and audit logging. Remove or generalize personal and sensitive geospatial information from broad reporting. Public release requires data-owner, legal, privacy, security and safeguards approval as applicable.

## 11. Adoption and release gates

Before operational use, approve source inventory, data owners, KPI catalogue, metric governance, quality tolerances, refresh schedules, audience matrix, access policy, retention, hosting, incident response, publication process, independent assurance and service-level objectives. All PICs, KPI targets, thresholds, integrations and production endpoints remain TBD.
