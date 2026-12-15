# NRIAMP Financial Reporting and Budget Control Workflow

**Status:** Proposed workflow — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Finance / Treasury / Project PICs:** TBD  
**Independent financial assurance:** Not yet appointed

## 1. Purpose and authority boundary

Define a controlled lifecycle for project cost estimates, budget proposals, authorizations, commitments, invoices, payments, reconciliations and financial reporting. This workflow is a proposed control design. It does not authorize receipt, custody, investment, borrowing, transfer or disbursement of funds.

## 2. Mandatory financial distinctions

The system and reports must keep these states distinct:
1. Indicative estimate;
2. Feasibility estimate;
3. Forecast;
4. Proposed budget;
5. Reviewed budget;
6. Approved budget;
7. Funding evidenced / committed;
8. Procurement award;
9. Executed contract commitment;
10. Verified invoice;
11. Approved payment;
12. Bank/custodian-confirmed disbursement;
13. Accounting actual;
14. Reconciled actual and close-out.

A status transition requires its own evidence and authority. A contract does not prove payment; a payment approval does not prove disbursement; a dashboard entry does not prove cash availability.

## 3. Financial category segregation

Maintain separate legal owner, ledger, account/custodian, access policy, reconciliation and reporting for:
- Government/public funds and appropriations;
- Government reserves and strategic inventory;
- Private corporate funds and shareholder capital;
- Commercial inventory and working capital;
- Cooperative/member funds;
- Donor and restricted grant funds;
- Client or third-party assets in custody.

No cross-category pooling, netting, pledge or use is permitted without documented lawful authority, explicit instrument, owner approval and accounting treatment. Never display a consolidated "available funds" number that obscures ownership or restrictions.

## 4. Workflow stages and evidence

### F0 — Estimate intake
Required: project ID, scope version, estimator, cost breakdown, quantity/unit basis, currency, price date, assumptions, exclusions, tax/FX/escalation basis, estimate maturity and source evidence. Missing data remains null.

### F1 — Estimate review
Finance checks arithmetic, unit rates, completeness, contingencies, cash-flow timing, funding category, uncertainty and consistency with scope and schedule. Reviewer and exceptions are recorded. Review does not equal budget approval.

### F2 — Budget proposal
Sponsor submits scope, estimate basis, schedule, affordability, funding plan, risk, procurement packages and required approvals. Status remains Proposed until authorized.

### F3 — Budget authorization
Competent authority verifies delegation, funding owner, amount/currency/period, restrictions, conditions, budget version and decision record. Approval is bounded by the documented authority and does not establish public-sector appropriation or government authority.

### F4 — Funding verification
Record lawful fund owner, account/custodian, instrument, executed agreement, conditions precedent, restrictions, availability period, currency, independent confirmation, legal/compliance checks and approval. A proposal or discussion is not committed funding.

### F5 — Commitment control
Before contract execution, verify approved scope and budget, procurement decision, legal review, authorized signatories, counterparty, contract value/currency, term, milestones, conditions and remaining budget. Record commitment only when the legally effective instrument is evidenced.

### F6 — Invoice and acceptance
Separate goods receipt/service confirmation, technical acceptance, invoice validation, tax documentation, contract match and payment approval. Record exceptions and disputes. No payment solely on a dashboard milestone.

### F7 — Payment authorization and disbursement
Payment preparation and release are separate. Require verified payee, bank/custodian controls, dual authorization, sanctions/fraud controls as applicable, contract milestone evidence and payment record. Disbursement status requires bank/custodian confirmation.

### F8 — Reconciliation and close-out
Reconcile budget, contract, purchase orders, receipts, invoices, approvals, bank/custodian statements, ledger and asset records. Document timing differences, restricted cash, tax, claims, accruals, retained amounts and unresolved balances. Close only with authorized review and evidence.

## 5. Segregation of duties

Separate requestor, estimator, reviewer, budget approver, funding verifier, procurement evaluator, contract signatory, receiver, technical acceptor, invoice verifier, payment preparer, payment releaser, ledger poster, reconciler and auditor. Where full separation is impracticable, require documented exception, compensating control and independent review. No single actor may create a vendor, approve its selection, certify receipt and release payment alone.

All role codes, monetary thresholds and delegation limits remain TBD pending written approval.

## 6. Variance and forecast management

Track approved budget baseline, approved changes, commitments, actuals, estimate-to-complete and forecast-at-completion separately. Variance explanations should identify quantity, rate, scope, schedule, FX, tax, inflation, productivity and risk drivers. Reforecasting does not change the approved budget; budget changes require a separate authorized decision.

## 7. Reporting controls

Every report must identify:
- Reporting entity and project scope;
- Reporting period and currency;
- Price base date and FX source/date;
- Funding category and lawful owner;
- Estimate/budget/commitment/payment state;
- Source system and evidence date;
- Reconciliation and validation status;
- Completeness, exclusions and limitations;
- Approver and report version.

Unreconciled or unverified values must be visibly flagged and excluded from verified actuals. Unknown values are null, not zero.

## 8. Exceptions, holds and escalation

Hold affected transactions for suspected fraud, unauthorized payee changes, sanctions concerns, missing authority, material reconciliation breaks, duplicate invoices, unsupported milestones, fund-owner restrictions or suspected misappropriation. Preserve evidence and escalate to authorized finance, legal, security and assurance functions. Emergency handling requires documented authority and post-event review.

## 9. System requirements

A future workflow service should enforce server-side permission and scope checks, immutable approval history, idempotent transaction references, maker-checker controls, versioned budgets, attachment/evidence references, duplicate detection, reconciliation status and controlled exports. Never store credentials or sensitive bank/payment details in the public repository.

## 10. Adoption gates

Before operational use, approve accounting policy, chart of accounts, legal entities, fund-category controls, delegated authorities, transaction limits, bank/custodian procedures, maker-checker rules, evidence retention, reconciliation cadence, incident handling, system security and independent assurance. PICs and all approval limits remain TBD.
