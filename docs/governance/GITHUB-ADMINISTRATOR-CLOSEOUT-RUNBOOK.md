# NRIAMP GitHub Administrator Closeout Runbook

**Document ID:** NRIAMP-GOV-GH-OPS-001  
**Version:** 1.1.0  
**Status:** Controlled operating instruction — proposed for review  
**Repository:** `eramarindocorp-EmAP/indonesia-national-resilience-nriamp`  
**Control issue:** [#37 — Release Tag and Deployment Controls](https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp/issues/37)

## 1. Purpose and operating boundary

This runbook provides a repeatable, GitHub-only procedure to complete repository release governance. It does not authorize programme delivery, government action, funding, procurement, contracting, production release, or deployment. A successful CI run or merged documentation PR is not operational authorization.

Only a repository administrator, or a custom role with the GitHub permission to edit repository rules, can create or edit repository rulesets. Environment administration also requires appropriate repository permissions. If a menu or control is unavailable, stop and have an authorized GitHub administrator perform the step; do not bypass controls.

## 2. Pre-flight: verify the repository and current state

1. Open the exact repository: https://github.com/eramarindocorp-EmAP/indonesia-national-resilience-nriamp
2. Confirm the repository name and owner before changing settings.
3. Open **Settings → Rules → Rulesets**.
4. Confirm the existing `main` branch ruleset remains Active.
5. Do not modify or reopen PR #36; its closure was intentional.
6. Use Issue #37 as the tracking record for release-tag and deployment controls.
7. Capture dated screenshots of the final settings. Do not include secrets, tokens, private keys, or sensitive personal data.

## 3. Create the protected release-tag ruleset

Navigate to **Settings → Rules → Rulesets → New ruleset → New tag ruleset**.

Set:

| Field | Required value |
|---|---|
| Ruleset name | `NRIAMP — Protected Release Tags` |
| Enforcement status | `Active` |
| Target | Include → Pattern |
| Tag pattern | `nriamp-v*` |
| Restrict creations | Enabled |
| Restrict updates | Enabled |
| Restrict deletions | Enabled |

### Bypass decision — do not confuse protection with operability

With **Restrict creations** enabled, only actors on the bypass list can create matching tags. Therefore, an empty bypass list is a deliberate **release freeze**, not a usable release process. Keep it empty while the release authority is unappointed. Before any legitimate release, the Project Owner must record a written appointment of a narrowly scoped release actor/team, and the administrator must add only that approved actor/team to the bypass list. Do not grant broad administrator bypass merely for convenience. Record the approver, scope, date, rationale, and review/expiry date in Issue #37.

Click **Create** only after checking the target pattern and three protections. Reopen the Rulesets page and verify the saved ruleset displays **Active** and the exact pattern. Record its URL/ID and evidence in Issue #37.

## 4. Configure GitHub Environments

Navigate to **Settings → Environments**.

### 4.1 Production environment

Create or inspect the environment named `production`. Do not add secrets until the environment owner and credential custody process are formally appointed.

Configure, where supported by the repository plan:

- Required reviewers: only formally appointed, independent release approvers.
- Prevent self-review: enabled.
- Deployment branches and tags: restrict to the approved release tag pattern `nriamp-v*`; do not allow arbitrary branches.
- Environment secrets: none until a documented need, owner, rotation process, and least-privilege scope are approved.
- Wait timer: use only if the governance authority sets a documented value.

If the plan does not expose a protection option, record **Not available on current plan/UI**; do not imply it is configured.

### 4.2 Staging / non-production environment

Use a separate `staging` environment for safe validation. Do not reuse production credentials. Restrict deployment refs to approved non-production branches/tags. Keep evidence separate from production evidence.

## 5. Harden GitHub Actions

Navigate to **Settings → Actions → General**.

Review and record:

1. **Actions permissions:** restrict use to the minimum approved action sources. Prefer GitHub-owned actions and explicitly approved actions.
2. **Workflow permissions:** set the default to read-only repository contents and permissions unless a workflow has a documented need for more.
3. **Approval controls:** require approval for workflows from outside collaborators where the option is available.
4. **Fork pull request workflows:** retain the safest available setting; never expose secrets to untrusted fork code.
5. **Workflow YAML:** add explicit job-level `permissions:` blocks. Grant only required scopes; use `contents: read` as the baseline.
6. **Third-party actions:** pin each action to a verified full commit SHA, not a mutable tag alone.
7. **Secrets:** never print secrets to logs, write them into repository files, or expose them to untrusted pull-request code.

Do not change workflow permissions blindly. Inspect each workflow's actual needs first and run CI after each controlled change.

## 6. Non-production validation

Do not create a production tag to test the control.

1. Use a clearly non-production tag namespace that does not match `nriamp-v*`, or use a dedicated test repository if the administrator approves it.
2. Verify that the protected production pattern cannot be created by an actor without bypass permission.
3. Verify the authorized test path only after a release actor is formally appointed.
4. Verify staging deployment restrictions and reviewer gates using harmless test content.
5. Confirm production remains unavailable to unapproved actors.
6. Save the test result, timestamp, actor, relevant run/URL, and observed outcome in Issue #37.

Never use a real production secret, live personal data, public-sector system, or real operational workflow for this test.

## 7. Independent review and closeout evidence

The independent reviewer must be a real person who did not author or administer the change. The reviewer must submit their own GitHub review; no one may submit a review on their behalf.

Evidence package:

- Active tag ruleset URL/ID and screenshot.
- Production and staging environment settings screenshots.
- Actions permission settings screenshot and workflow review summary.
- Non-production test run URL and results.
- Reviewer identity, review submission URL, findings, and disposition.
- Open exceptions, accountable owner, due date, and expiry/review date.

Do not mark a control complete based only on a screenshot of an unsaved form. Verify the persisted settings after saving.

## 8. Release gate

A production release remains **BLOCKED** until all of the following are true:

- Tag ruleset is Active and verified.
- Release actor is formally appointed and narrowly scoped.
- Production environment protections are saved and verified.
- Actions permissions and workflows are reviewed.
- Non-production tests pass.
- Independent review is submitted and findings are resolved or formally accepted.
- Project Owner records a separate written release decision.

This repository process does not establish any external statutory, regulatory, government, land, funding, procurement, or community authorization.

## 9. Evidence checklist for Issue #37

- [ ] Tag ruleset saved and re-read from GitHub.
- [ ] Release actor appointment recorded (or release freeze retained).
- [ ] Production environment protections saved and re-read.
- [ ] Staging environment protections saved and re-read.
- [ ] Actions default and workflow permissions reviewed.
- [ ] Non-production validation completed.
- [ ] Independent GitHub review submitted.
- [ ] Project Owner release decision separately recorded.
- [ ] All evidence linked in Issue #37.

## 10. Official GitHub references

- [Creating rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [Managing rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository)
- [Managing environments for deployment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
- [Workflow permissions](https://docs.github.com/en/actions/security-for-github-actions/automatic-token-authentication)

---

**Control owner:** TBD by written appointment  
**Repository administrator:** TBD  
**Independent assurance reviewer:** Not yet appointed  
**Document custodian:** Project governance (appointment pending)
