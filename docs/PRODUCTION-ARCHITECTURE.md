# NRIAMP Production Architecture — Foundation Draft 1.0

## Delivery status
This is a target architecture and implementation baseline. The current GitHub Pages/static dashboard is a planning prototype, not a production command platform. It does not yet provide authenticated user access, persistent operational transactions, approval authority, or government-system integrations.

## Target logical architecture
1. Presentation: responsive application for Founder, PMO, Finance, Project, Risk & Compliance, and Asset Management.
2. Identity: managed OIDC provider, MFA, session controls and user lifecycle.
3. API: versioned REST API, schema validation, rate limiting, server-side authorization and idempotency for writes.
4. Application services: project registry, investment gates, financial monitoring, asset registry, risk register, KPI reporting, approvals and document metadata.
5. Data: relational database, controlled migrations, encrypted backups, retention and recovery.
6. Audit: append-only events for authentication, data changes, approvals, exports and privileged actions.
7. Observability: structured logs, metrics, traces, alerting and incident response.
8. Integration boundary: approved partner and public-sector interfaces only, under documented agreements and scoped credentials.

## Role model
| Role | Default access | Prohibited by default |
|---|---|---|
| Founder / Board | Portfolio-wide read; designated approvals | Altering audit events |
| PMO | Project records, milestones and dependencies | Unapproved financial release |
| Finance | CAPEX/OPEX, cashflow, debt and budget records | Project technical sign-off |
| Investment Committee | Investment dossier and gate recommendations | Changing source evidence |
| Project Manager | Assigned project scope, schedule, risk and progress | Other projects outside assignment |
| Asset Manager | Assigned assets, maintenance and lifecycle | Changing investment approvals |
| Risk & Compliance | Controls, risk, evidence and remediation | Editing source transactions |
| Auditor | Read-only evidence and audit history | Operational data mutation |
| Public viewer | Published non-sensitive summaries only | Internal project or financial detail |

Authorization must be enforced server-side. Hiding a browser menu item is not access control. Privileged roles require MFA and periodic access review.

## Investment gate workflow
G0 Strategic Alignment → G1 Initial Screening → G2 Pre-Feasibility → G3 Feasibility → G4 Investment Approval → G5 Legal & Procurement → G6 Construction → G7 Commissioning → G8 Operations → G9 Asset Review.

Each transition captures actor, timestamp, decision, evidence references, authority, comments and version. A project cannot progress merely because a field is edited. Approval permissions must be separate from project data-entry permissions.

## Financial control
- Store amounts as integer minor units or exact decimal values, never binary floating-point for money.
- Require currency, unit, valuation date, source, preparer, reviewer and approval status for every estimate.
- Keep CAPEX, OPEX, working capital, financing, public-service costs and commercial revenues distinguishable.
- Null means not estimated; it must not be silently interpreted as zero.
- Maintain model versions and immutable approval snapshots.
- Do not expose confidential financial assumptions in a public static website.

## Data classification
- Public: approved high-level program descriptions and public-facing aggregate KPIs.
- Internal: draft project register, operational status and non-public delivery documentation.
- Confidential: investment models, investor information, contracts, commercial terms and non-public site due diligence.
- Restricted: credentials, personal data, sensitive security information and protected government data.

The current repository is public. Only public planning-level content may be committed here. Confidential and restricted information requires an approved private environment and separate access controls.

## Minimum security baseline
- OIDC authentication, MFA and short-lived sessions.
- Server-side RBAC and project-level authorization.
- TLS in transit and encryption at rest.
- Secrets in an approved secret manager; never in Git.
- Input validation, output encoding, CSRF protection where applicable, secure headers and rate limiting.
- Dependency scanning, static analysis, secret scanning and code review.
- Append-only audit records with restricted write access.
- Encrypted backups, tested restore procedures and documented RPO/RTO.
- Incident response, vulnerability management and periodic penetration testing.
- Privacy impact assessment and retention schedule where personal data is processed.

## Deployment stages
A — Prototype: static dashboard, public planning data and register validation.
B — Controlled pilot: approve identity provider, backend hosting, database, data ownership, threat model, access matrix and operational owner. Deploy to a restricted environment.
C — Production readiness: security testing, disaster recovery test, audit review, data-owner acceptance, legal review, operating procedures and formal go-live authorization.

No production status is claimed until all Stage C acceptance criteria are evidenced.

## Decisions required before backend implementation
1. Select identity provider and MFA policy.
2. Select database and hosting provider, including data residency requirements.
3. Confirm data controller, processor, owner and retention responsibilities.
4. Approve role assignments and named approvers.
5. Confirm which data classes may be processed and in which environment.
6. Approve API integrations and lawful data-sharing agreements.
7. Approve production budget, support model and service-level objectives.

## Acceptance criteria
- Users authenticate through the approved identity provider.
- Authorization tests prove role and project boundaries.
- All write operations are auditable and versioned.
- Financial values have source and review metadata.
- Backup restore and disaster recovery tests pass.
- Security findings are remediated or formally risk-accepted.
- Project owners validate project and asset data.
- Formal production go-live approval is recorded.
