# NRIAMP Permission Catalogue and Approval Matrix — Controlled Template

**Status:** Draft template; not an approved permission policy  
**Project leadership:** Ferdynand Marthing, Project Owner and Central Project Lead  
**PIC assignments:** TBD  
**Policy approver:** Project Owner, subject to applicable corporate and legal authority  
**Independent assurance:** Pending separate reviewer appointment

## 1. Purpose and control rule

This register is the controlled place to define permission codes, permitted actions, resource scope, approval limits, and separation-of-duties requirements before domain API routes are enabled.

No role code or approval authority is created by this template. Every row remains **NOT APPROVED** until a named authority, scope, evidence, effective date, and approval record are completed.

The API must deny by default. An empty or unapproved permission set must never grant access.

## 2. Permission catalogue

| Permission code | Business function | Allowed actions | Resource scope | Conditions / restrictions | Status |
|---|---|---|---|---|---|
| TBD | Project portfolio read | TBD | TBD | Read-only; field minimization | NOT APPROVED |
| TBD | Project submission | TBD | TBD | Submitter cannot approve own submission | NOT APPROVED |
| TBD | Technical review | TBD | TBD | Evidence-based review; no financial authority | NOT APPROVED |
| TBD | Legal/compliance review | TBD | TBD | Within professional mandate and delegated scope | NOT APPROVED |
| TBD | Safeguards review | TBD | TBD | Consultation and safeguard evidence required where applicable | NOT APPROVED |
| TBD | Project gate decision | TBD | TBD | Separate decision authority and immutable record required | NOT APPROVED |
| TBD | Finance review | TBD | TBD | Review does not itself authorize disbursement | NOT APPROVED |
| TBD | Procurement review | TBD | TBD | Separate requisition, evaluation, award, and payment duties | NOT APPROVED |
| TBD | Security administration | TBD | TBD | Privileged access logged; no self-review | NOT APPROVED |
| TBD | Audit / assurance read | TBD | TBD | Read-only access; reviewer independence and conflict checks | NOT APPROVED |

## 3. Approval and segregation matrix

| Activity | Initiator | Reviewer | Decision authority | Required separation |
|---|---|---|---|---|
| Project registration | TBD | TBD | TBD | Initiator cannot approve own registration |
| Technical gate submission | TBD | TBD | TBD | Submitter separated from technical reviewer and approver |
| Legal / safeguards acceptance | TBD | TBD | TBD | Review by appropriately qualified and authorized function |
| Procurement requisition | TBD | TBD | TBD | Requisition, evaluation, award, receipt, and payment separated |
| Financial commitment | TBD | TBD | TBD | Commitment authority documented; budget and funds verified |
| Payment instruction | TBD | TBD | TBD | Dual control; maker/checker; independent reconciliation |
| Privileged access grant | TBD | TBD | TBD | Requester, approver, and implementer separated where feasible |
| Audit finding closure | TBD | TBD | TBD | Finding owner cannot independently validate own closure |

All names remain TBD until formally appointed. All decision authorities remain TBD until documented evidence establishes the applicable delegation.

## 4. Mandatory policy metadata for every permission

Before a permission is approved, record:
- Unique permission code and human-readable purpose;
- Owning organization and responsible workstream;
- Permitted actions and prohibited actions;
- Organization, project, region, and data classification scope;
- Eligibility and prerequisite training/qualification, if applicable;
- Approval authority and delegation evidence;
- Conflict-of-interest and segregation-of-duties constraints;
- Audit events and retention requirements;
- Effective date, expiry/review date, and revocation process;
- Negative and positive integration test references.

## 5. API enforcement requirements

1. Never accept role codes, organization ownership, reviewer identity, approval state, or audit actor from an untrusted request body as authority.
2. Resolve principal identity and role grants from trusted identity and database records.
3. Resolve project ownership and access scope from database relationships.
4. Require route-specific action policy in addition to role and resource scope.
5. Apply the same row-level scope to list, detail, export, and mutation endpoints.
6. Reject self-approval and incompatible duties at the service/domain layer, not only in the user interface.
7. Write immutable audit evidence for successful mutations and security-relevant denials.
8. Fail closed when identity, permission, or authorization stores are unavailable.
9. Review and revoke expired, orphaned, or excessive grants periodically.
10. Do not expose finance, reserve, procurement, personal, or other sensitive data before legal basis, data classification, and access controls are approved.

## 6. Funding and public-authority boundary

The permission catalogue does not authorize access to, transfer of, or representation about public funds, government reserves, commercial inventory, cooperative accounts, or private corporate funds. These remain distinct categories with their own lawful owners, mandates, controls, and records.

Project Owner direction is internal project governance; it does not replace government approval, statutory authority, land rights, concession, procurement law, financial institution controls, or community consent/consultation requirements.

## 7. Approval record

| Field | Required entry |
|---|---|
| Policy version | TBD |
| Prepared by | TBD |
| Reviewed by | TBD |
| Approved by | TBD |
| Authority / delegation reference | TBD |
| Approval date | TBD |
| Effective date | TBD |
| Next review date | TBD |
| Evidence location | TBD |

**Release rule:** Domain routes that depend on this catalogue remain disabled until the relevant permission entries are completed, approved by the proper authority, implemented, tested, and independently reviewed where required.
