# Main Branch Protection Verification — Non-Production Test

**Purpose:** Verify that the repository ruleset targeting `main` enforces pull-request review and required GitHub Actions checks.

**Classification:** Governance verification artifact; non-production.

## Test boundaries

- This file contains no operational, financial, personal, classified, or programme implementation data.
- This test does not authorize programme execution, procurement, funding, contracting, deployment, or release.
- No changes are proposed for the `main` branch directly.

## Expected controls

1. Changes are proposed through a pull request targeting `main`.
2. At least one approval is required.
3. Approval must remain valid for the latest reviewable push.
4. The required status check `Validate portfolio register and PostgreSQL migration` must pass.
5. The branch must be up to date with `main`.
6. Conversation threads must be resolved before merge.

## Evidence to record

- Pull request URL and head SHA.
- Required status-check result.
- Review state and merge-blocking conditions.
- Confirmation that no merge was performed as part of this test.

**Acceptance limitation:** A successful CI run alone does not prove that every control is enforced. Enforcement must be observed on the pull request before any merge is considered.
