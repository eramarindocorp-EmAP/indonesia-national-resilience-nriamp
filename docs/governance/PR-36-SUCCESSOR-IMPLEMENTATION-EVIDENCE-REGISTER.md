# PR #36 Successor — Release Control Implementation Evidence Register

**Record status:** Open implementation work — evidence not yet complete  
**Parent change:** PR #36 — Governance: Release, Tag & Deployment Control Standard  
**Parent PR status:** Merged on 15 December 2026  
**Successor purpose:** Track the repository-side implementation and verification evidence required by the merged standard. This record does not reopen or alter the historical status of PR #36.

## 1. Authority and safety boundary

This register is an internal repository governance aid. A merged document, successful CI run, repository setting, or Project Owner decision does not itself authorize a production release, deployment, programme execution, funding, procurement, contracting, access to government systems, or processing of sensitive data.

No administrator, reviewer, release authority, environment owner, or operational owner is appointed by this record. Names remain **TBD** until formally appointed and recorded by the competent authority.

## 2. Implementation and evidence matrix

| Control | Required GitHub-side action | Minimum evidence to close | Current disposition |
|---|---|---|---|
| Production tag namespace | Confirm approved version/tag pattern; create tag-targeting ruleset | Ruleset ID, target pattern, enforcement state, bypass list, administrator and verification timestamp | OPEN — tag ruleset not verified |
| Tag immutability | Restrict tag creation, update and deletion to approved actors | Read-back of ruleset restrictions and a safe non-production test | OPEN — not verified |
| Release actor | Formally appoint a narrowly scoped release actor | Written appointment, scope, expiry/review date and separation-of-duties check | OPEN — no appointment evidenced |
| GitHub Actions permissions | Review repository workflow permissions and individual workflow token scopes | Settings read-back, workflow permission review and least-privilege evidence | OPEN — not verified |
| Non-production environment | Identify/create an environment with restricted deployment refs | Environment configuration read-back, owner and test evidence | OPEN — not verified |
| Production environment | Configure only after competent owner and approvers are appointed | Environment protection read-back, required reviewers, deployment restrictions and audit evidence | BLOCKED — no verified owner/approver |
| Self-approval prevention | Enable where supported for protected deployment approvals | Configuration evidence and test showing separation of approver from initiator | OPEN — capability/configuration not verified |
| Independent assurance | Obtain review by a competent person independent of author and implementer | GitHub review record plus reviewer competence/independence confirmation | OPEN — implementation assurance outstanding |
| Release evidence retention | Define and test retention of release decision, source SHA, CI, review, artifact digest and deployment outcome | Evidence index and access/retention verification | OPEN — not verified |
| Production release gate | Keep production release disabled until every applicable legal, security, privacy, safeguards and operational gate is accepted | Signed release decision and all gate evidence | BLOCKED — no authorization |

## 3. Acceptance criteria

This successor work may be considered complete only when:

1. Every control above has a named accountable administrator or owner, appointed through an appropriate written process.
2. Each GitHub configuration is read back from GitHub after saving; screenshots or API evidence identify the repository, setting, date and verifier.
3. Tests use non-production refs, synthetic data and non-production credentials only.
4. Required CI checks pass on the exact commit being reviewed.
5. A competent independent reviewer submits an actual GitHub review; the author does not self-approve.
6. Any unsupported GitHub control has a documented limitation and an approved compensating control.
7. No unresolved mandatory security, privacy, legal, human-rights, environmental/social, operational or funding-owner condition is waived by this repository record.

## 4. Explicit non-goals

This register does not create production secrets, deploy workflows, create release tags, publish a GitHub Release, configure production environments, grant bypass rights, or enable production deployment. Those actions require separately verified authority and administrator capability.

## 5. Relationship to PR #36

PR #36 remains the immutable historical record of the merged governance standard. This successor PR is a separate, additive implementation-evidence record. It must not be described as reopening, reverting, replacing, or changing the merged state of PR #36.

**Current decision:** Continue implementation tracking; production remains on HOLD until all applicable gates are evidenced and accepted.
