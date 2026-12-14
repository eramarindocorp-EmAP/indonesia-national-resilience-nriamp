# NRIAMP Security Acceptance Test Matrix

This matrix defines evidence required before any production release. It is a test plan, not a claim that every control has passed.

| Domain | Test | Expected result | Current evidence |
|---|---|---|---|
| Authentication | Missing bearer token | 401 | API middleware implemented; integration test pending |
| Authentication | Invalid signature, issuer, audience, or expired token | 401 | JWT verifier implemented; integration test pending |
| Identity lifecycle | Unknown, pending, suspended, or revoked account | 403 | Active-account lookup implemented; integration test pending |
| Identity store | PostgreSQL unavailable during account lookup | 503 | Error path implemented; integration test pending |
| Authorization | Missing required role | 403 | Predicate unit tests; route integration pending |
| Authorization | Resource belongs to another organization | 403 | Scope predicate unit tests; route integration pending |
| Authorization | Cross-organization access without explicit oversight role | 403 | Scope predicate unit tests; route integration pending |
| Authorization | Expired role assignment | Role excluded | SQL filters expired grants; integration test pending |
| Workflow | Self-approval or incompatible duties | Denied | Not implemented |
| Workflow | Invalid gate/status transition | 409 or 422; no mutation | Not implemented |
| Audit | Update/delete audit event | Database exception | Trigger verified by CI |
| Transport | Production database TLS disabled | Startup configuration rejected | Configuration unit test added; latest CI pending |
| Operations | Database readiness probe fails | 503 | Endpoint implemented; integration test pending |
| Supply chain | Dependency vulnerability review | No unresolved critical/high finding or documented exception | Not yet configured |

## Release-blocking conditions
- Any route that reads or mutates domain data without role and resource-scope enforcement.
- Any approval or financial action without segregation-of-duties checks.
- Any public exposure of confidential, restricted, or personal information.
- Any production release without tested backup restoration, monitoring, incident response, and rollback evidence.
- Any project status represented as an approval or funding commitment without verified documentary authority.

## Evidence handling
Record CI run IDs, commit SHAs, test output, reviewer identity, exceptions, and remediation references in the release evidence register. Do not store credentials, access tokens, personal data, or restricted operational details in this repository.
