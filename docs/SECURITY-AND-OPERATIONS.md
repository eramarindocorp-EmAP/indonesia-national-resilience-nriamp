# NRIAMP Security & Operations Checklist — Draft 1.0

## Before any restricted pilot
- [ ] Repository visibility and data classification reviewed.
- [ ] Separate private application repository/environment provisioned if confidential data is needed.
- [ ] Identity provider, MFA and account lifecycle approved.
- [ ] Server-side RBAC and project-level authorization tested.
- [ ] Database encryption, backup and restore tested.
- [ ] Audit event immutability and retention approved.
- [ ] Threat model and privacy assessment completed.
- [ ] API inventory and data-sharing agreements approved.
- [ ] Incident response and vulnerability disclosure process documented.
- [ ] Named system owner, data owners and support rota appointed.

## Before production go-live
- [ ] Independent application security test completed.
- [ ] High and critical vulnerabilities remediated or formally risk-accepted.
- [ ] Disaster recovery exercise passed and RPO/RTO evidenced.
- [ ] Finance and investment calculations independently validated.
- [ ] Project owners sign off project and asset data.
- [ ] Legal and regulatory review completed.
- [ ] User acceptance test and accessibility review completed.
- [ ] Monitoring, alerting and escalation tested.
- [ ] Rollback and release approval documented.

## Operating controls
- Review privileged access quarterly and on role changes.
- Review dependencies and security advisories continuously.
- Test backup restoration at least quarterly.
- Reconcile key project and financial records on a defined schedule.
- Record incidents, near misses and corrective actions.
- Publish only approved non-sensitive aggregate information.
