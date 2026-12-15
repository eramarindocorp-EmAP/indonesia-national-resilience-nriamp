# NRIAMP Repository Protection and Approval Governance Standard

**Status:** Proposed repository control standard — configuration and adoption pending  
**Repository:** eramarindocorp-EmAP/indonesia-national-resilience-nriamp  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Repository administrator:** TBD  
**Independent reviewers:** To be appointed; none evidenced in current PR review records

## 1. Purpose and limitation

This standard defines minimum GitHub governance controls for protecting the NRIAMP default branch and material changes. It is a configuration specification only. It does not prove that branch protection is enabled, that rulesets exist, or that any reviewer has been appointed.

The current integration could not read the branch-protection endpoint (HTTP 403), and the rulesets listing returned an empty collection. These observations do not establish whether controls exist outside the integration's visibility. Repository administration must verify settings directly in GitHub.

## 2. Required default-branch controls

For the `main` branch, the repository administrator should configure and verify:

1. Require a pull request before merging.
2. Require at least one approval from an eligible reviewer other than the author.
3. Dismiss stale approvals when new commits are pushed.
4. Require approval of the most recent reviewable push by someone other than its pusher, where supported.
5. Require status checks before merging; select the exact validation workflow/check context after confirming its stable name.
6. Require branches to be up to date before merging where practical.
7. Require conversation resolution.
8. Block force pushes and branch deletion.
9. Restrict bypass privileges to explicitly authorized administrators and document any bypass.
10. Apply equivalent protection to release branches and other critical refs as approved.

A two-reviewer policy may be adopted for material security, finance, privacy, authorization, production or data-governance changes after reviewer capacity is established. Do not configure a requirement that cannot be satisfied by the actual eligible reviewer population.

## 3. Reviewer eligibility and independence

- PR authors must not approve their own changes.
- The author of a material control must not be its sole reviewer.
- Security-sensitive changes require a competent security reviewer.
- Legal, finance, safeguards and privacy changes require reviewers competent in those domains.
- Independent assurance must remain separate from delivery and control ownership.
- Reviewers must disclose conflicts and recuse where appropriate.
- No reviewer identity or approval may be fabricated to satisfy a branch rule.

PICs and reviewer assignments remain TBD until formally appointed.

## 4. Required status checks

The repository's validation workflow currently includes portfolio validation and PostgreSQL migration checks. Administrators must confirm the exact check-run names and successful execution before selecting required checks.

Minimum future checks should be evaluated for:
- schema and migration validation;
- API static checks and unit/integration tests;
- authorization and tenant-isolation tests;
- secret scanning and dependency vulnerability checks;
- code quality and documentation validation;
- build provenance and artifact integrity where applicable.

A passing CI workflow is technical evidence only. It is not independent approval, legal authorization, funding approval or production release permission.

## 5. Administrative activation procedure

1. Repository administrator opens Settings → Branches (or Rules → Rulesets, depending on GitHub UI).
2. Identify the default branch and create a ruleset or branch protection rule targeting `main`.
3. Apply the approved controls in Sections 2–4.
4. Define the administrator bypass list and rationale.
5. Save the configuration.
6. Test with a non-admin account or controlled test PR that direct pushes and unapproved merges are blocked.
7. Capture a dated configuration export or screenshots with sensitive information redacted.
8. Record the administrator, rule ID/name, target branch, required checks, reviewer policy, bypasses and verification result in the repository control register.
9. Re-test after material changes to workflows, permissions or repository ownership.

Do not claim activation until the save operation and independent verification are evidenced.

## 6. Exception and emergency change process

Emergency bypass requires:
- incident or urgency reference;
- scope and reason;
- authorized approver;
- named executor;
- risk and impact assessment;
- compensating checks;
- evidence preservation;
- post-change independent review;
- expiry and corrective action.

An emergency bypass must never silently become a permanent exception.

## 7. Current control status

| Control | Current evidence status |
|---|---|
| Default branch identified as main | Observed |
| Required PR approvals | Not verified |
| Required status checks | Workflow exists; branch requirement not verified |
| Force-push restriction | Not verified |
| Branch deletion restriction | Not verified |
| Rulesets visible to integration | Empty list observed |
| Branch protection endpoint | Read blocked with HTTP 403 |
| Independent reviewer appointments | TBD |
| Administrator activation evidence | Not supplied |

## 8. Approval record

| Field | Status |
|---|---|
| Repository administrator | TBD |
| Policy owner | Ferdynand Marthing, Project Owner / Central Project Lead |
| Security reviewer | TBD |
| Independent reviewer | TBD |
| Approval authority | TBD |
| Effective date | TBD |
| Verification evidence ID | TBD |

**Control statement:** This standard is a proposed configuration baseline. Only an authorized repository administrator can activate GitHub settings. Do not represent repository protection as active until configuration and verification evidence are recorded.
