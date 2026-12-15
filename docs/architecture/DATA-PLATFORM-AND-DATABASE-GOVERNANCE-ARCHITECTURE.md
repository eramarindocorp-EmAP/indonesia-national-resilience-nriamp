# NRIAMP Data Platform and Database Governance Architecture

**Status:** Proposed target architecture — design approval and implementation pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Data Owner / Platform / Database PICs:** TBD  
**Independent architecture and security review:** Not yet appointed

## 1. Purpose and scope

Define the target governance architecture for NRIAMP data, persistence, integration and reporting. This document is a design standard only. It does not create or modify database schemas, deploy services, authorize integrations, or approve live data ingestion.

The platform must support traceable project records, lifecycle decisions, evidence, spatial metadata, KPI definitions, financial control records, procurement records, risks, safeguards and audit history while preserving strict data boundaries.

## 2. Architecture principles

- **Authority follows evidence:** every material status and decision links to an authorized record and supporting evidence.
- **Default deny:** access is denied unless identity, role, organization, project, dataset and action scopes are explicitly authorized.
- **Data minimization:** collect only what is necessary for an approved purpose.
- **Separation of duties:** data entry, validation, approval, payment, administration and independent assurance are separated.
- **Lineage by design:** source, transformation, version, timestamp and responsible actor are traceable.
- **Domain separation:** public, private, reserve, cooperative, donor, commercial and third-party data are not blended.
- **Fail closed:** authorization or policy-service failure must not expose protected data.
- **No silent correction:** changes are versioned, reasoned and auditable.
- **Portable and documented:** formats, schemas and interfaces are documented to reduce lock-in and enable controlled recovery.

## 3. Logical data domains

The following are logical domains, not approved physical tables or final schemas:
1. Organization and identity references;
2. Portfolio, program and project master records;
3. Lifecycle gates, decisions and approvals;
4. Evidence register and document metadata;
5. Regional and spatial metadata;
6. KPI catalogue, observations and data-quality issues;
7. Estimates, budgets, commitments, invoices and reconciliations;
8. Procurement packages, suppliers and contracts;
9. Risk, compliance, incidents and assurance findings;
10. Safeguards, consultation and grievance metadata;
11. Actions, dependencies and change requests;
12. Immutable audit events and security access records.

Each domain requires a designated data owner and steward, approved classification, retention schedule, access policy, authoritative source and data-quality rules before operational ingestion.

## 4. Data classification and handling

Use a formally approved classification policy. Candidate handling categories:
- **Public:** approved for unrestricted publication.
- **Internal:** routine project information for authorized workforce access.
- **Confidential:** commercially, financially or organizationally sensitive information.
- **Restricted:** personal data, protected grievances, security-sensitive information, credentials, sensitive infrastructure details, or legally restricted records.

These labels are proposed pending adoption. Classification must be based on impact, legal obligations, contractual restrictions and risk. Apply encryption in transit and at rest, least-privilege access, controlled export, retention limits, secure deletion and incident logging.

Never commit credentials, tokens, private keys, personal identity records, bank/account data, confidential financial assumptions, whistleblower identities or restricted source datasets to the public repository.

## 5. Identity, tenancy and authorization

- Use an approved identity provider and authenticated subject identifiers.
- Resolve organization and project membership server-side; never trust client-supplied organization/project scope.
- Enforce tenant and project isolation at every query and mutation boundary.
- Apply action-specific permissions after role and resource-scope checks.
- Deny by default when role policy, resource mapping or authorization dependency is missing.
- Log privileged access, exports, permission changes and denied access attempts.
- Require periodic access recertification and prompt revocation on role/contract termination.
- Use separate service identities per environment and workload; avoid shared human credentials.

No production identity provider, role code, entitlement, tenant or access grant is approved by this document.

## 6. Data integrity and evidence model

Every material record should carry:
- Stable ID and record type;
- Organization and project scope where applicable;
- Status and version;
- Source and evidence references;
- Created/updated timestamps and actor/service identity;
- Effective date and reporting period where relevant;
- Classification and retention category;
- Validation and approval state;
- Supersession or correction relationship.

Evidence records should capture source, originator, received date, authenticity/verification method, file hash where applicable, access restriction, retention and reviewer. A file upload alone does not establish authenticity or approval.

## 7. Database design and transaction controls

Physical database design must be based on approved domain models and reviewed requirements. Apply:
- Referential integrity and explicit foreign keys;
- Unique constraints for stable identifiers and idempotency keys;
- Check constraints for controlled state values;
- Transaction boundaries for multi-record decisions;
- Optimistic concurrency or equivalent protection against lost updates;
- Parameterized queries and input validation;
- Bounded pagination and query limits;
- Explicit tenant/project filters in data access layers;
- Soft deletion only where legally and operationally justified, with retention controls;
- Append-only or tamper-evident audit events for material actions.

Avoid storing sensitive documents as unrestricted database blobs. Store them in an approved protected object store with metadata, authorization and retention controls.

## 8. Integration and data exchange

All integrations require an owner, purpose, lawful basis, data contract, classification, source authority, authentication, authorization, rate limits, monitoring, retry policy, error handling and termination procedure.

Use versioned API contracts and schema validation. For asynchronous exchange, require durable event identifiers, idempotent consumers, dead-letter handling and replay controls. Do not treat a successful transport acknowledgement as business acceptance or approval.

No government, financial institution, supplier, donor, public data or third-party integration is authorized by this architecture.

## 9. Backup, recovery and continuity

Before production, approve:
- Recovery time objective (RTO) and recovery point objective (RPO);
- Backup frequency, encryption and access separation;
- Immutable/offline backup strategy where appropriate;
- Geographic and provider failure assumptions;
- Restore testing schedule and evidence;
- Disaster recovery roles and communications;
- Data integrity checks after restoration;
- Retention and secure disposal rules.

RTO/RPO values remain TBD until a business-impact analysis and authorized approval are completed. A successful backup job is not proof of recoverability; restore tests are required.

## 10. Observability and operational controls

Monitor application health, database availability, connection saturation, query performance, failed jobs, replication/backup status, queue lag, data freshness, authorization denials and suspicious exports. Logs must avoid secrets and unnecessary personal data. Alert thresholds, escalation owners and service-level objectives remain TBD pending approval.

## 11. Environment separation and release

Separate development, test, staging and production environments. Use synthetic or appropriately masked data outside production. Production data must not be copied into development/test without documented lawful basis and safeguards. Secrets are injected from an approved secrets manager, never stored in source control.

Production release requires architecture approval, threat model, privacy/legal review, data-owner sign-off, migration and rollback plan, access tests, backup/restore evidence, monitoring, incident response and independent assurance.

## 12. Adoption register

Before implementation, approve and record:
- Logical and physical data models;
- Data owners, stewards and custodians;
- Classification and retention schedules;
- Identity provider and authorization policy;
- Integration inventory and data contracts;
- Hosting, encryption, key management and secrets;
- Backup/restore and disaster recovery objectives;
- Monitoring, incident and vulnerability management;
- Privacy, legal, security and safeguards assessments;
- Independent architecture/security review.

All appointments, targets, service levels, production endpoints and implementation decisions remain TBD until formally approved.
