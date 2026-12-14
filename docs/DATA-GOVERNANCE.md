# NRIAMP Data Governance Standard

## 1. Purpose and scope
This standard governs data created, processed, stored, exchanged, and reported by the Indonesia National Resilience Master Plan (NRIAMP) platform. It applies to project portfolio data, program and regional registers, gate reviews, approvals, risk records, asset records, documents, user identities, and audit events.

NRIAMP is a planning and portfolio-governance platform. It does not confer statutory authority, public procurement authority, regulatory approval, or investment-management licensing on Eramarindo Corporation or any platform user.

## 2. Data classification
| Class | Examples | Minimum handling |
|---|---|---|
| Public | Approved public program descriptions and published project summaries | May be published after content-owner approval |
| Internal | Working registers, operational status, non-public coordination notes | Authenticated access; least privilege |
| Confidential | Commercial proposals, pricing, financing assumptions, negotiation records | Need-to-know access; encryption; controlled export |
| Restricted | Personal data, credentials, security-sensitive records, protected community information | Strong access controls, purpose limitation, explicit retention and incident procedures |

Do not place confidential or restricted records, personal data, credentials, tokens, production URLs, or private funding assumptions in this public repository.

## 3. Identity and access
- Authenticate users through a separately approved identity provider.
- Use unique human identities; prohibit shared accounts for privileged work.
- Enforce MFA for administrators, approvers, finance, procurement, and data custodians.
- Apply role-based access and organization/project scope; default deny.
- Separate request, review, approval, payment authorization, and audit duties.
- Privileged access must be time-bound, logged, periodically recertified, and revoked promptly.
- Service identities must be non-human, narrowly scoped, rotated, and stored in a secrets manager.

Suggested roles (final mapping requires governance approval): Platform Administrator, Program Owner, Project Sponsor, Technical Reviewer, Finance Reviewer, Legal Reviewer, E&S Reviewer, Procurement Reviewer, Approver, Asset Operator, Auditor, Read-only Public.

## 4. Project approval integrity
- A project record in NRIAMP is not evidence of government approval, land rights, financing commitment, procurement award, or construction authorization.
- Candidate regions and sites remain candidates until documentary assessment and authorized approval are recorded.
- Every gate decision must identify the decision-maker, authority/organization, date, outcome, conditions, and supporting evidence.
- A project cannot be marked approved solely because a user changes a status field.
- Investment commitment requires separately documented authority, due diligence, licensing checks, contracts, and funds availability.
- Government funds, public reserves, cooperative funds, donor funds, and private commercial funds must remain distinguishable.

## 5. Audit and evidence
Record security-relevant and business-critical events: authentication and access changes, role grants/revocations, project status changes, gate reviews, approval decisions, document uploads/versions, exports, and privileged actions. Audit events should include actor, timestamp, action, entity, request correlation ID, outcome, and minimal change metadata. Do not store passwords, access tokens, or unnecessary personal data in logs.

Evidence references must resolve to controlled document storage. Record a cryptographic checksum where practical. Audit logs must be append-only for application roles and exported to separately protected retention storage in production.

## 6. Privacy and records management
Before collecting personal data, document the purpose, legal basis, data owner, data subjects, minimum fields, access roles, retention period, deletion/archival process, and data-subject request process. Conduct a privacy impact assessment where processing may create elevated risk. Do not store sensitive community or beneficiary-level information in the public project register.

## 7. Security baseline
- TLS for all network traffic; encryption at rest for production data and backups.
- Managed secrets; no secrets in source control or client-side bundles.
- MFA, secure session management, rate limiting, and account lockout protections.
- Input validation, parameterized SQL, dependency scanning, and regular patching.
- Encrypted backups with tested restoration and documented RPO/RTO.
- Centralized monitoring, alerting, incident response, and breach escalation.
- Separate development, test, staging, and production environments.
- Production data must not be copied into development or test without approved masking.

## 8. Governance ownership
Each dataset must have a named Data Owner and Data Steward. The Data Owner approves purpose, classification, access, quality rules, retention, and publication. The Data Steward maintains definitions, lineage, validation, and issue resolution. System administrators operate infrastructure but do not acquire authority to approve the underlying business data.

## 9. Release condition
This standard becomes operational only after it is adopted by the relevant governance authority, translated into enforceable application controls, tested, and supported by approved operating procedures. Documentation alone is not proof of compliance.
