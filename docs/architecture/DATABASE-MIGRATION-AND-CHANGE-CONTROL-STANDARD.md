# NRIAMP Database Migration and Change Control Standard

**Status:** Proposed engineering control — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Engineering / Database / Release PICs:** TBD  
**Independent reviewer:** Not yet appointed

## 1. Purpose

Establish safe, reviewable controls for database schema, data model, migration, index, function, trigger and database permission changes. The standard does not authorize a production migration or alter the current schema.

## 2. Source of truth

- Store migration files in version control and apply them in deterministic order.
- Every migration has a unique immutable identifier, description, author, timestamp and related change request.
- Do not edit a migration that has been applied to a shared or production environment; issue a forward corrective migration.
- Record supported database engine/version and extension dependencies.
- Keep generated schema snapshots and documentation synchronized where adopted.
- Never include production data, credentials or private connection strings in migration files.

## 3. Migration design

Each migration proposal must include:
- Business/technical rationale and affected domains;
- Before/after schema description;
- Data classification and affected records;
- Compatibility with currently deployed application versions;
- Locking, table size, runtime and availability impact;
- Referential integrity and data backfill approach;
- Index strategy and query-plan impact;
- Audit, retention and access-control implications;
- Roll-forward and rollback/restore approach;
- Verification queries and acceptance criteria.

Prefer additive, backward-compatible changes. Use expand-migrate-contract where application/database compatibility requires staged deployment. Avoid destructive changes until dependent services are migrated and evidence confirms safe removal.

## 4. Data migration and backfill

- Define source-to-target mapping, transformation rules and exclusions.
- Preserve original source references and provenance.
- Make backfills restartable and idempotent.
- Use checkpoints and bounded batches for large datasets.
- Validate row counts, key uniqueness, null rates, referential integrity and domain totals.
- Reconcile material totals before and after migration.
- Record rejected, quarantined and corrected records.
- Never fabricate missing values or silently convert unknown values to zero.
- Protect personal, financial, security and restricted records during transfer.

## 5. Testing requirements

Before merge, migrations should be tested against a disposable database matching the supported engine/version:
1. Apply all migrations from an empty database.
2. Upgrade from the previous supported schema.
3. Validate constraints, indexes, triggers, functions and permissions.
4. Run application unit and integration tests.
5. Verify tenant/project isolation and default-deny authorization.
6. Test duplicate/retry/idempotency behavior.
7. Test failure interruption and safe rerun where applicable.
8. Validate backup/restore and rollback or forward-fix procedure for material changes.
9. Check query performance and lock impact for high-volume changes.
10. Confirm audit records are generated and protected.

CI success is necessary but not sufficient for production approval.

## 6. Review and segregation

Require review by engineering and relevant domain/data owners. Material security, privacy, financial, legal or safeguards changes require corresponding specialist review. The migration author must not be the sole approver for a material production change. Independent assurance is separate from code review and must be documented.

PIC assignments and approval roles remain TBD; do not infer reviewer identity or authority.

## 7. Deployment controls

Production migration requires:
- Approved change record and maintenance window where needed;
- Verified backup and tested recovery path;
- Explicit release authorization and named operator;
- Pre-migration health and capacity checks;
- Monitoring and stop conditions;
- Controlled execution with captured logs;
- Post-migration verification and reconciliation;
- Rollback/forward-fix decision authority;
- Incident escalation and communication plan.

Do not run production migrations directly from a developer workstation. Use a controlled deployment identity and auditable release pipeline. Separate deployment credentials from application runtime credentials.

## 8. Emergency changes

Emergency changes require documented incident reference, narrow scope, risk assessment, authorized emergency approver, independent post-change review, evidence preservation and time-bound follow-up. Emergency procedure does not waive legal obligations, data-owner restrictions or mandatory safeguards.

## 9. Audit and records

Retain change request, approvals, code review, CI results, migration logs, backup evidence, execution identity, timestamps, verification results, incidents and follow-up actions. Protect evidence from alteration and restrict sensitive logs.

## 10. Adoption gates

Before adoption, approve database support matrix, migration naming/versioning, release authority, production deployment process, backup/restore objectives, emergency process, audit retention and independent review model. All remain TBD pending formal approval.
