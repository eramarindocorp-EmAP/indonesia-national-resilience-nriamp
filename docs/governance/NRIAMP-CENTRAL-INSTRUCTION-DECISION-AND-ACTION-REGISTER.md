# NRIAMP Central Instruction, Decision & Action Register

**Project Owner / Central Project Lead:** Ferdynand Marthing  
**System of record:** GitHub — `eramarindocorp-EmAP/indonesia-national-resilience-nriamp`  
**Status:** Register template; entries are created only when an actual instruction or decision is issued and recorded  
**Version:** 1.0

## 1. Purpose

This register provides a single traceable record for material internal instructions, project decisions, priority changes, scope changes, escalations and actions issued under the Project Owner's direction.

It does not manufacture decisions or approvals. An entry must reflect an actual instruction or decision and must link to its GitHub evidence. Blank fields remain TBD; no placeholder is treated as an appointment, delegation, approval or commitment.

## 2. Control rules

1. Ferdynand Marthing is the Project Owner / Central Project Lead for internal NRIAMP direction, priorities and coordination.
2. All material internal instructions and decisions are recorded in GitHub Issues, pull requests, commits or this register.
3. Each instruction must state its scope, intended outcome, owner (or TBD), due date (or TBD), dependencies and acceptance evidence.
4. Changes to approved baselines require a change record and review through a pull request.
5. Workstream owners and PICs have no delegated authority unless a written appointment or explicit delegation is recorded.
6. A GitHub merge or CI result is not a statutory, funding, procurement, land, permit, community-consent or programme approval.
7. Affected work must be held and escalated where a legal, safety, security, human-rights, community, integrity or funding-control stop condition is triggered.
8. GitHub is the sole NRIAMP internal project workspace and system of record. External services are used only when authorized and documented under the Central Command & GitHub-Only Operating Directive.

## 3. Instruction / decision entry template

Copy this template for each material instruction or decision:

### NRIAMP-DIR-[YYYY]-[NNN] — [Short title]

- **Record type:** Instruction / Decision / Priority / Scope Change / Escalation
- **Issued by:** Ferdynand Marthing, Project Owner / Central Project Lead (or actual authorized issuer)
- **Date and time (UTC):** TBD
- **Related project / work package:** TBD
- **Instruction / decision:** TBD
- **Purpose and expected outcome:** TBD
- **Scope included:** TBD
- **Scope excluded:** TBD
- **Authority basis / delegation:** Existing charter reference or written delegation; otherwise TBD
- **Responsible owner:** TBD
- **Contributors / PICs:** TBD until appointed
- **Dependencies:** TBD
- **Risk and safeguard implications:** TBD
- **Required evidence / acceptance criteria:** TBD
- **Due date / review date:** TBD
- **GitHub issue / PR / commit:** TBD
- **Status:** Draft / Issued / In progress / Blocked / Completed / Superseded
- **Completion evidence:** TBD
- **Closure decision:** TBD

## 4. Action tracking template

| Action ID | Related instruction | Action / deliverable | Owner | Due date | Dependency | Acceptance evidence | Status |
|---|---|---|---|---|---|---|---|
| NRIAMP-ACT-[NNN] | TBD | TBD | TBD | TBD | TBD | TBD | Not started |

## 5. Decision lifecycle

Draft → Issued → Acknowledged → In progress → Evidence submitted → Reviewed → Closed / Superseded.

A status transition must be supported by a GitHub record. "Completed" means the defined deliverable has been produced and its acceptance evidence recorded; it does not imply external authorization or operational readiness.

## 6. Escalation and stop-work record

For each escalation, record:
- Issue ID, affected scope and time detected.
- Nature of concern: legal / safety / security / human rights / community / integrity / funding / data / other.
- Immediate containment and activity held.
- Person or authority notified and notification time.
- Evidence preserved and access restrictions applied.
- Required investigation / review.
- Authorized restart decision, conditions and evidence; or continued hold.

No contributor may override a valid stop-work condition through a routine status update, merge, CI result or dashboard change.

## 7. Initial register status

No historic or future instruction is fabricated in this template. Existing project direction is documented in the [Central Command & GitHub-Only Operating Directive](NRIAMP-CENTRAL-COMMAND-AND-GITHUB-ONLY-OPERATING-DIRECTIVE.md). Current role appointments, external approvals and funding authorizations remain as recorded in the repository: TBD / not evidenced unless a valid written record is linked.
