# NRIAMP Cybersecurity and Business Continuity Architecture

**Status:** Proposed security and resilience architecture — adoption and implementation pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Security / IT / Privacy / Operations / Continuity PICs:** TBD  
**Independent security assessor:** Not yet appointed

## 1. Purpose and limits

Define security and continuity requirements for a future NRIAMP digital platform and associated operational processes. This is a target architecture only. It does not assert that a production system, security certification, disaster-recovery capability, security operations center or incident-response team is deployed.

Security controls must be proportionate to data classification, threat model, legal obligations and operational criticality.

## 2. Security principles

- Secure by design and default deny;
- Least privilege and separation of duties;
- Strong identity, authentication and session controls;
- Defense in depth and explicit trust boundaries;
- Data minimization, encryption and key separation;
- Secure software supply chain and reproducible builds;
- Continuous monitoring and evidence preservation;
- Resilience, tested recovery and graceful degradation;
- Independent assessment for material systems;
- No secrets, private keys, personal data or restricted operational details in public source control.

## 3. Security architecture domains

1. **Identity and access:** approved identity provider, MFA, lifecycle management, privileged access and periodic recertification.
2. **Application security:** threat modeling, secure coding, input validation, output encoding, CSRF protection where relevant, rate limiting and abuse prevention.
3. **API security:** authenticated service identities, scoped authorization, schema validation, replay/idempotency protection and controlled error handling.
4. **Data protection:** classification, encryption in transit/at rest, key management, tokenization/masking and controlled exports.
5. **Infrastructure:** hardened configuration, network segmentation, environment isolation, patching and workload identity.
6. **Supply chain:** dependency inventory, lockfiles, vulnerability scanning, artifact provenance, signed releases and restricted build permissions.
7. **Monitoring:** security logs, alert triage, anomaly detection, audit retention and time synchronization.
8. **Recovery:** protected backups, restoration tests, continuity procedures and recovery communications.

Technology vendors and products remain unselected unless separately approved.

## 4. Identity and privileged access

Use a formally approved identity provider. Require MFA for privileged and sensitive access; prefer phishing-resistant methods where practical. Prohibit shared administrator accounts. Grant access by approved role, organization, project, dataset and action scope. Privileged access must be time-bounded, logged and periodically reviewed.

Production identity must be derived from trusted server-side authentication and authorization sources. Never trust client-supplied role, organization or project headers as proof of identity or entitlement. Emergency access requires documented justification, approval, monitoring and post-use review.

## 5. Application, API and data controls

- Maintain threat models and data-flow diagrams for sensitive services.
- Validate requests against versioned schemas and enforce resource-level authorization on every operation.
- Use parameterized database queries and safe output handling.
- Apply rate limits, quotas, request size limits and abuse detection.
- Prevent insecure direct object references and cross-tenant data leakage.
- Protect against injection, SSRF, broken access control and unsafe file uploads.
- Use idempotency and replay controls for state-changing operations.
- Avoid sensitive data in URLs, logs, analytics and error messages.
- Encrypt sensitive data and separate key administration from application operators.
- Test backup restoration and access denial, not only successful paths.

No production API or integration is authorized by this architecture.

## 6. Secure development and release

Require:
- Protected and reviewed change workflow once repository controls are formally enabled;
- Peer review by competent reviewers and independent review for material security changes;
- Automated tests, dependency and secret scanning;
- Software bill of materials where appropriate;
- Build provenance and artifact integrity;
- Environment-specific secrets injection;
- Staging validation and rollback plan;
- Vulnerability triage and documented exceptions;
- Production release approval by authorized roles.

CI success is necessary but not sufficient for release. A merge does not constitute security approval or authorization to process live sensitive data.

## 7. Logging and security monitoring

Record authentication events, privileged actions, permission changes, sensitive exports, policy denials, configuration changes and security incidents. Logs must be tamper-resistant, time-synchronized, access-controlled and retained under an approved schedule. Minimize personal data and never log credentials, tokens, private keys or full sensitive payloads.

Define detection use cases, severity, triage ownership, escalation, evidence preservation and reporting cadence before production operation. PICs and service levels remain TBD.

## 8. Incident response lifecycle

1. Prepare roles, contact trees, playbooks and evidence procedures.
2. Detect and report suspected events through approved channels.
3. Triage severity, scope, affected systems and legal notification duties.
4. Contain safely without destroying evidence.
5. Eradicate root cause and validate system integrity.
6. Recover from trusted sources and monitor for recurrence.
7. Notify affected parties and authorities where legally required.
8. Conduct post-incident review and track corrective actions.

Include playbooks for credential compromise, ransomware, data breach, unauthorized access, supplier compromise, service outage, destructive change and loss of critical infrastructure. Do not publish sensitive indicators or incident details in public repositories.

## 9. Business impact and continuity planning

For each critical service/process, document:
- Business purpose, dependencies and maximum tolerable disruption;
- Impact over time and affected stakeholders;
- Recovery Time Objective (RTO) and Recovery Point Objective (RPO);
- Minimum service level and manual fallback;
- People, facilities, suppliers, data and technology dependencies;
- Recovery sequence, authority and communications;
- Alternate provider/region and concentration risks;
- Testing frequency, results and corrective actions.

RTO/RPO and service criticality remain TBD pending business-impact analysis and approval.

## 10. Backup and disaster recovery

Use encrypted, access-separated and tamper-resistant backups. Define backup frequency, retention, key custody, geographic resilience, immutable/offline copies where appropriate and secure disposal. Test restoration from backup in an isolated environment, including integrity, application compatibility and access controls. A successful backup job is not proof of recoverability.

Document failover criteria, data-loss decisions, recovery authority, reconciliation after restoration and return-to-primary procedures. No recovery capability is claimed until tested evidence exists.

## 11. Third-party and supplier security

Before connection or procurement, assess supplier security posture, data access, subcontractors, hosting location, incident notification, vulnerability management, audit rights, data return/deletion, business continuity and exit strategy. Restrict integration credentials and monitor access. No third-party integration is authorized by this document.

## 12. Adoption and assurance gates

Before production use, approve threat models, asset inventory, identity provider, access matrix, data classification, key management, secure development process, vulnerability management, incident response, supplier assessments, business-impact analysis, RTO/RPO, backup/restore tests, continuity exercises, privacy/legal review and independent security assessment.

All appointments, technical selections, thresholds, production endpoints and recovery objectives remain TBD until formally approved.
