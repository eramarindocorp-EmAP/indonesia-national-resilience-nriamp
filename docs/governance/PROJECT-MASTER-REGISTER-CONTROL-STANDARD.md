# NRIAMP Project Master Register — Control Standard

**Document status:** Controlled working standard — proposed for governance approval  
**Project:** Indonesia National Resilience Master Plan 2027–2045  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Workstream PICs:** TBD; no appointment is implied by this document  
**Independent assurance:** Separate reviewer appointment pending  
**Applies to:** Portfolio dashboard, project register, supporting data files, API resources, and future reporting extracts

## 1. Purpose

Establish one traceable, quality-controlled project record for each NRIAMP project concept, proposal, approved project, delivery activity, asset, and closure record. The register is a portfolio-control instrument. A record is not, by itself, evidence of legal approval, government mandate, site control, financing, procurement award, or authority to commence work.

The public dashboard and `data/master-register.json` remain planning-level outputs. They must not contain confidential financial assumptions, personal data, security-sensitive infrastructure information, protected community information, credentials, or non-public government data.

## 2. Register principles

1. **One project, one immutable ID.** Project IDs are unique and never recycled. Mergers, splits, and replacements are linked by relationships; the original record is retained.
2. **Separate dimensions.** Strategic fit, lifecycle gate, delivery status, approval status, funding status, procurement status, and operational status are distinct fields.
3. **Evidence before status.** Status changes require a dated evidence reference and accountable decision record.
4. **Unknown is not zero.** Missing values remain null / TBD; do not infer cost, revenue, schedule, land availability, funding, or readiness.
5. **Candidate is not approved.** Regions, sites, partners, and sponsors remain candidates until the relevant due diligence and competent-authority decision are documented.
6. **Traceable change.** Material edits record who changed what, when, why, and under which authority.
7. **Least disclosure.** Public, internal, confidential, and restricted data are separated at source and in every export.
8. **No implied mandate.** Eramarindo's internal project governance does not create public authority, concession, land rights, regulatory approval, procurement authority, or government endorsement.

## 3. Canonical project record

The existing public register contains a compact set of fields. The following is the target logical record; additions are proposed and must be implemented through reviewed migrations and API contracts, not by silently changing production data.

| Domain | Required fields | Control |
|---|---|---|
| Identity | Project ID, Project Name, Program ID, record version | Immutable unique ID; valid parent program |
| Classification | Project Type, sector/subsector, geography level | Controlled vocabularies; unknown values flagged |
| Scope | Scope / Description, objectives, outputs, exclusions | Versioned baseline; measurable and bounded |
| Ownership | Project Owner, Project Sponsor, responsible organization | Named appointment and delegation evidence; TBD until assigned |
| Location | Region ID, province, area, site status, coordinates where approved | Candidate vs selected vs legally secured must be distinct |
| Lifecycle | Investment Gate, Project Status, gate history | Derived from approved gate decisions; no direct unsubstantiated edit |
| Authority | Approval Status, authority type, approval reference/date | Competent authority and document reference required |
| Finance | CAPEX, OPEX, revenue, currency, price basis/date, estimate class | Null until supported; estimates not commitments |
| Funding | Funding Status, funding category, committed amount, evidence | Distinguish public, private, donor, cooperative, and other funds |
| Feasibility | FS Status, study scope, independent reviewer, findings | Study status separate from gate outcome |
| Delivery | procurement status, contract reference, milestone, schedule baseline | Award and notice-to-proceed evidence required |
| Risk & safeguards | principal risks, E&S status, consultation status, mitigations | Sensitive information stored in restricted systems |
| Reporting | KPI set, baseline, target, reporting period, data owner | Definitions and evidence required |
| Records | document IDs, evidence references, last verified date | Versioned controlled repository; checksum where practical |

## 4. Controlled status dimensions

Do not collapse these dimensions into one generic status.

- **Lifecycle gate:** proposed sequence G0–G7 in the Lifecycle and Stage-Gate Standard.
- **Project delivery status:** ST-00 concept / not initiated; subsequent codes must be formally defined and approved before use.
- **Approval status:** Not approved / Pending / Approved / Rejected / Suspended / Withdrawn, with a decision record and authority reference. The existing public validator currently permits only Not approved, Pending, and Approved; changes require validator and dashboard updates.
- **Funding status:** Unfunded / Funding under assessment / Indicative only / Committed / Disbursed / Suspended / Closed. A status must never imply money is available unless the relevant account owner and evidence confirm it.
- **Site status:** Candidate / Under assessment / Selected subject to conditions / Rights verified / Not available. Legal rights are independently evidenced.
- **Feasibility status:** Not started / In progress / Draft submitted / Reviewed / Accepted / Rejected. Acceptance is not the same as project approval.

## 5. Evidence and verification rules

Every material field must identify its source and verification state. Use a controlled evidence register with:
- Evidence ID and document title;
- Issuer / originating organization;
- Document type and authority basis;
- Issue date, effective date, expiry date (if any);
- Version and cryptographic checksum where practical;
- Classification and permitted audience;
- Related project, gate, approval, and decision IDs;
- Reviewer, review date, outcome, and outstanding conditions;
- Storage URI in an access-controlled document system.

A web link, presentation, email, verbal statement, draft letter, or project entry is not automatically an approval instrument. Validate issuer, authority, scope, validity, and authenticity.

## 6. Data quality controls

At minimum, validate:
- uniqueness and immutability of Project ID;
- Program ID and Region ID referential integrity;
- mandatory fields and controlled vocabularies;
- lifecycle/status combinations are valid;
- numeric values are finite, non-negative, currency-labelled, and tied to a price basis;
- null values are not silently converted to zero;
- target dates and milestones are chronologically coherent;
- funding and approval states have supporting evidence;
- candidate geographies are not represented as selected/secured;
- confidential/restricted fields do not appear in public outputs;
- every material change has an audit event and reason.

Data quality outcomes: Validated, Valid with warnings, Quarantined, or Rejected. Quarantined records are excluded from executive totals and public publication until resolved.

## 7. Change and approval workflow

1. Submit a change request with project ID, proposed field changes, rationale, evidence, and requested effective date.
2. Data Steward (PIC TBD) checks completeness, lineage, duplicates, classification, and validation rules.
3. Relevant technical, legal, safeguards, finance, procurement, or operational reviewer checks only within their approved mandate.
4. Decision authority is checked against a written delegation register; if no valid authority is recorded, the change remains pending.
5. Approved changes are versioned and applied through controlled workflow; material decisions are immutable events.
6. Data Owner confirms publication class and reporting treatment.
7. Audit and periodic recertification review changes, stale records, and exceptions.

The Project Owner provides central project direction. This does not authorize self-approval where separation of duties or independent review is required.

## 8. Financial and public-funds boundary

Never combine or net public funds, government reserves, private corporate funds, commercial inventory, cooperative accounts, donor funds, or third-party assets into a single “available funds” figure. Each has a distinct legal owner, mandate, custody, accounting basis, and evidence trail.

A planning estimate is not a financing commitment. A financing discussion is not a signed facility. A signed facility is not necessarily a disbursement. A disbursement must be verified by the lawful account owner and recorded separately from budget approval.

## 9. Publication and reporting

The public dashboard may show only approved public information. Publication requires:
- data-owner approval;
- classification and privacy check;
- confirmation that no restricted location, security, personal, commercial, or negotiation data is exposed;
- reconciliation to the current approved register version;
- visible “planning / candidate / not approved” qualifiers where relevant.

Executive reporting must disclose record coverage, missingness, stale-data rate, unresolved quality exceptions, and the date of last verification. Never present incomplete data as a fully validated national portfolio.

## 10. Minimum governance metrics

Track at least:
- percentage of records with unique ID and valid parent links;
- percentage with named, formally appointed owner and sponsor;
- percentage with current evidence references;
- percentage with verified cost basis and estimate date;
- percentage of gate decisions with complete authority and evidence;
- percentage of funding claims reconciled to lawful owner evidence;
- stale records beyond review interval;
- open data-quality exceptions by severity;
- records excluded from public reporting;
- overdue actions and expired approvals.

Targets and review intervals remain TBD until formally approved.

## 11. Adoption and implementation boundary

This document is a proposed control standard, not evidence of formal policy adoption. Operational adoption requires approval by the appropriate corporate governance authority, named Data Owner and Data Steward appointments, approved vocabularies, controlled evidence storage, workflow implementation, access controls, audit logging, testing, and independent assurance where required.

No database schema, public register, API, dashboard, procurement, funding, or project status is changed merely by publishing this document.
