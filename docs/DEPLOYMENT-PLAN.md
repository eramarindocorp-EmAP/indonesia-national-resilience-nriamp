# NRIAMP Deployment Plan — Draft 1.0

## Current state
The repository hosts a public static prototype and planning-level JSON. GitHub Actions validation is being introduced. GitHub Pages activation and live URL remain unverified.

## Recommended deployment sequence
1. Keep the public repository limited to non-confidential source and planning-level data.
2. Use GitHub Pages only for approved public summaries and prototype demonstration.
3. Provision a separate private backend environment for internal project and finance operations.
4. Select hosting, database and identity provider through a documented architecture decision.
5. Configure domain, TLS, environment-specific secrets and deployment approvals.
6. Run security, privacy, data-quality and recovery tests.
7. Obtain system owner and data-owner acceptance before production go-live.

## Release gates
- R0 Source and data validation.
- R1 Architecture and threat-model approval.
- R2 Restricted pilot security and user acceptance.
- R3 Production readiness review.
- R4 Formal go-live approval.

## Important
No live API, database, authentication service, confidential workbook, government integration, or production deployment is created by the current repository changes. Those require separately provisioned infrastructure, approved account access and named operational owners.
