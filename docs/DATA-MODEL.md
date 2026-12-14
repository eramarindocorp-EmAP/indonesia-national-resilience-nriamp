# NRIAMP Core Data Model — Draft 1.0

## Core entities
- Program: strategic portfolio cluster and accountable sponsor.
- Region: candidate geography and study status.
- Project: project identity, scope, owner, region, gate and status.
- ProjectGateEvent: immutable record of gate transition and evidence.
- Estimate: CAPEX/OPEX/revenue estimate with unit, currency, basis date, source and review state.
- Asset: commissioned asset linked to a project, owner, operator and lifecycle plan.
- Risk: risk statement, likelihood, impact, owner, mitigation and residual exposure.
- KPI: definition, unit, baseline, target, reporting period and evidence.
- Approval: decision authority, decision, timestamp, evidence and document version.
- AuditEvent: actor, action, entity, before/after references and timestamp.

## Data rules
1. IDs are immutable and unique.
2. Gate transitions are append-only events; current gate is derived.
3. Estimates retain source and review history; missing values remain null.
4. Candidate region is not a final site selection.
5. Project status, funding status and approval status are separate.
6. A project cannot be marked funded without documentary evidence and verification.
7. An asset becomes operational only after acceptance and commissioning evidence.
8. Every KPI has a named data owner and reporting frequency.

## API resource outline
- GET /api/v1/programs
- GET /api/v1/regions
- GET /api/v1/projects
- GET /api/v1/projects/{projectId}
- GET /api/v1/projects/{projectId}/gate-events
- POST /api/v1/projects/{projectId}/gate-submissions
- GET /api/v1/assets
- GET /api/v1/risks
- GET /api/v1/kpis
- GET /api/v1/audit-events (auditor / authorized compliance role only)

Write endpoints require authentication, authorization, request validation, CSRF protections where applicable, idempotency where appropriate, and immutable audit logging. No backend endpoints are deployed by this document.
