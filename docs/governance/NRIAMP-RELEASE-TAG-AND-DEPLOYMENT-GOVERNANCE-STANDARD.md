# NRIAMP Release, Tag and Deployment Governance Standard

**Status:** Proposed control standard — adoption and operational configuration pending  
**Applies to:** Repository releases, version tags, deployment environments, production credentials and release evidence  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Repository administrator / release authority / environment approvers:** TBD until appointed in writing

## 1. Purpose and authority boundary

This standard defines minimum governance controls for packaging, approving, publishing and deploying NRIAMP software or documentation releases.

It is an internal repository-control proposal. It does not confer statutory authority, government mandate, permit, license, funding approval, procurement authority, operational acceptance or authorization to deploy any programme capability. A repository administrator can configure GitHub controls but cannot substitute for a legally competent project, asset, data or operational authority.

No release or deployment is authorized solely by a successful build, green CI check, merged pull request, GitHub environment approval or publication of a release artifact.

## 2. Release classes

Classify every release before preparation:

| Class | Description | Minimum disposition |
|---|---|---|
| Documentation-only | Policies, registers, plans and non-sensitive records | PR review, required CI, content owner acceptance |
| Prototype / demonstration | Synthetic data, mock services, non-production interface | Explicit non-production label, security review proportional to exposure, no real sensitive data |
| Internal test | Test environment, disposable datasets and test credentials | Test owner, access restriction, test evidence and cleanup plan |
| Pre-production | Candidate intended for controlled acceptance testing | Independent technical/security review, acceptance plan, rollback and environment approval |
| Production | Release intended for operational users or live data | All applicable legal, security, privacy, operational, safeguards and release gates formally accepted |

Release class must be recorded in the release request and release notes. Do not describe a prototype or synthetic-data dashboard as production-ready.

## 3. Release eligibility gates

A release may proceed to authorization review only when all applicable gates have evidence:

1. **Scope and ownership:** release ID, version, change summary, service boundary, accountable product owner and operational owner.
2. **Source integrity:** exact source commit SHA, reviewed PRs, protected target branch and traceable build inputs.
3. **Quality:** required CI checks pass on the exact release commit; test scope, limitations and known defects are recorded.
4. **Independent review:** competent reviewer independent of the author and implementer for material security, architecture, data or operational changes.
5. **Security and privacy:** threat review, dependency and secret scanning as applicable, data classification, privacy review, access control and incident contact.
6. **Legal and safeguards:** applicable authority, permits, contractual constraints, stakeholder and environmental/social requirements verified by competent parties.
7. **Operations:** monitoring, support ownership, backup/restore evidence, continuity, incident response, capacity and rollback readiness.
8. **Release decision:** named authorized release authority, decision date, approved scope, restrictions, conditions and evidence references.

A missing mandatory gate is a hold. A conditional approval is permitted only where the governing policy and law allow it, and must state restrictions, owner, expiry and monitoring. No waiver may override law, permit conditions, mandatory safety controls, human-rights safeguards or funding-owner restrictions.

## 4. Tag and version governance

- Use a documented, consistent version convention; reserve production version tags for authorized releases.
- Protect release tag patterns through repository rulesets where supported. The exact pattern must be approved before configuration.
- Restrict tag creation, updates and deletion to explicitly authorized release roles; do not grant broad bypass rights.
- Treat published release tags as immutable. Corrections require a new version and a documented supersession note; do not silently move an existing production tag.
- Where supported and operationally approved, require signed annotated tags and verify signer identity and trust before publication.
- Each tag must point to the exact approved commit SHA and be cross-referenced to the release decision record.
- Never create a production tag from an unreviewed branch, a draft PR, or a commit whose required checks have not passed.

**Configuration status:** Production tag rules have not yet been evidenced as configured in this repository. The repository administrator must implement and verify the approved tag pattern in GitHub Settings → Rulesets → Tags. Do not invent a tag pattern or release approver.

## 5. GitHub release record

Every release record should include:

- Release identifier and semantic version;
- Release class and environment;
- Tag name and target commit SHA;
- Source PRs and issue/change references;
- Required CI run links and conclusions;
- Independent review evidence and unresolved findings;
- Security/privacy/legal/safeguards acceptance references, as applicable;
- Known limitations, dependencies and data classification;
- Release authority and approval record;
- Deployment scope, time window and rollback reference;
- Post-release verification and incident contact.

Release notes must distinguish proposed, tested, approved, published and deployed states. Do not imply a deployment occurred merely because a GitHub Release object exists.

## 6. Deployment environment controls

For each environment, the repository administrator and competent environment owner should configure, where supported:

- Separate non-production and production environments;
- Environment-scoped secrets and variables; never store credentials in source files or repository documentation;
- Required reviewers for sensitive or production deployments;
- Prevent self-review where supported;
- Deployment branch/tag restrictions limited to approved refs;
- Wait timers or change windows where required;
- Least-privilege GitHub Actions permissions and narrowly scoped tokens;
- Protected deployment workflows and explicit environment references;
- Auditability of approvals, deployment initiator, commit SHA, artifact and outcome.

Production environment approvers must be appointed in writing and must not be inferred from repository ownership or Project Owner status. If the GitHub plan or repository configuration does not support a control, document the limitation and an approved compensating control; do not claim the control is active.

**Configuration status:** Environment protections and production deployment permissions have not yet been verified through the available repository connection. No production environment or approver is asserted to exist.

## 7. Build and artifact integrity

- Build from the approved commit in a controlled GitHub Actions workflow.
- Pin third-party actions to immutable commit SHAs where feasible and review updates.
- Minimize workflow permissions; use read-only permissions by default and grant write permissions only to the job that requires them.
- Do not expose secrets to untrusted pull-request code.
- Preserve artifact name, digest/checksum, source SHA, workflow run, build timestamp and retention period.
- Separate build from deployment; deployment must consume the reviewed artifact rather than rebuilding from an unreviewed ref.
- Do not use production secrets in pull-request validation or fork workflows.
- Record provenance and attestations where supported and approved.

## 8. Deployment decision and rollback

Before deployment, the release decision record must identify:

- Authorized change scope and target environment;
- Approved artifact digest and source SHA;
- Deployment operator and approver;
- Pre-deployment backup or recovery point where relevant;
- Health checks, smoke tests and acceptance thresholds;
- Monitoring and incident escalation contacts;
- Rollback trigger, owner, procedure and recovery target;
- Data migration compatibility and recovery plan;
- Communications and affected stakeholder plan.

If a release fails a mandatory check, creates a material security/privacy/safety issue, exceeds approved scope or lacks required authorization, stop deployment and invoke the incident/change-control process. Do not bypass branch or environment controls as a routine workaround.

## 9. Separation of duties

At minimum, separate the following roles where the risk warrants it:

| Role | Responsibility | Independence requirement |
|---|---|---|
| Change author | Implements the change | Cannot provide the sole approval for own change |
| Technical reviewer | Reviews implementation and tests | Not the author; competent for affected domain |
| Security/privacy reviewer | Reviews material security or data impact | Independent from implementation of the control |
| Release authority | Approves release scope and timing | Formally delegated; not inferred |
| Deployment operator | Executes approved deployment | Cannot self-authorize a restricted production release |
| Operations owner | Accepts operational support and monitoring | Written appointment and readiness evidence |
| Independent assurance | Tests governance/control evidence | Separate from delivery and management approval |

Names and appointments remain TBD until documented. Do not fabricate independent review evidence or use a self-review as assurance.

## 10. Emergency change and bypass

Emergency changes require a documented incident or urgency, narrowly scoped authorization, minimum safe review, immutable evidence, time-limited access and retrospective independent review. Emergency bypass is not enabled by this standard.

Any future bypass actor must be explicitly approved, limited to the smallest practical scope, recorded in the repository ruleset, monitored and reviewed after use. No bypass should permit unlawful activity, unapproved financial action, unsafe operation or disregard of mandatory safeguards.

## 11. Evidence register

Maintain a release evidence record with:

| Evidence | Minimum fields |
|---|---|
| Release request | ID, class, scope, owner, requested window |
| Source traceability | PR, commit SHA, tag and change references |
| CI | Workflow run, required check names, exact SHA, conclusion |
| Reviews | Reviewer identity, competence, independence, decision and date |
| Security/privacy | Assessment scope, findings, remediation and acceptance |
| Legal/safeguards | Applicable obligations and competent acceptance evidence |
| Environment | Environment name, approvers, deployment restrictions and secrets owner |
| Deployment | Artifact digest, initiator, approver, timestamp, outcome |
| Recovery | Backup/restore evidence, rollback test and incident plan |
| Final decision | Authorized authority, conditions, expiry and evidence links |

Keep sensitive evidence in appropriately access-controlled systems. Do not commit credentials, personal data, confidential operational details or protected incident records to this repository.

## 12. Repository administrator implementation checklist

- [ ] Approve the production tag namespace and version convention.
- [ ] Create and activate a tag-targeting ruleset for the approved production tag pattern.
- [ ] Restrict tag creation, updates and deletion to explicitly approved release actors.
- [ ] Keep bypass empty until a written exception is approved.
- [ ] Review repository Actions permissions and workflow token permissions.
- [ ] Inventory existing environments and identify their owners.
- [ ] Configure environment-scoped secrets, required reviewers and deployment branch restrictions where supported.
- [ ] Prevent self-approval for production deployments where supported.
- [ ] Verify release and deployment audit evidence using a non-production test.
- [ ] Record screenshots/API evidence, date, administrator and any limitations.
- [ ] Obtain independent review of the implementation.
- [ ] Keep production release disabled until all applicable gates are accepted.

## 13. Current verified status and limitations

As of 15 December 2026, the repository main ruleset has been read back and verified active with pull-request review and the required CI check. A non-production PR test demonstrated the required CI check passing while the PR remained blocked pending review.

The repository Releases endpoint returned an empty list at the time checked. Tag rules and deployment environment protections have not been verified. The available GitHub connector does not expose a ruleset-write action or a supported environment-administration write action. Therefore, this document records the required controls but does not claim they have been configured.

**No production release, deployment, programme execution, funding, procurement, contracting or sensitive-data integration is authorized by this document.**
