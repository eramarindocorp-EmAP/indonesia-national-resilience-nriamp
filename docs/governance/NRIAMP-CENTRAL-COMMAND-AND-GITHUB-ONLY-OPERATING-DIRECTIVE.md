# NRIAMP Central Command & GitHub-Only Operating Directive

**Programme:** Indonesia National Resilience Master Plan 2027–2045  
**Directive status:** Project Owner instruction recorded as an internal project-control directive; subject to the authority boundaries below  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**Effective record date:** 15 December 2026  
**System of record:** GitHub repository `eramarindocorp-EmAP/indonesia-national-resilience-nriamp`

## 1. Central command

All NRIAMP internal project work is conducted under the direction and command of **Ferdynand Marthing**, acting as Project Owner / Central Project Lead. This includes project priorities, sequencing, internal instructions, workstream coordination, repository governance, documentation standards, backlog direction, technical development priorities, reporting and internal delivery coordination.

No PMO member, domain PIC, workstream participant, contractor or contributor may independently represent a change in project direction, scope, priority, funding status, programme approval or external commitment as authorized unless it is recorded through the applicable decision process and supported by the required authority.

The Project Owner's direction governs internal project coordination. It does not replace statutory powers, public-sector mandates, regulator decisions, permits, land rights, funding approvals, procurement authority, community consent or any other approval that applicable law reserves to another competent party.

## 2. GitHub-only project operating environment

GitHub is the exclusive project workspace and official system of record for NRIAMP planning, documentation, software development and internal delivery control. Project work must be conducted and evidenced in the repository wherever technically and legally appropriate.

The GitHub operating model includes:

- **Source of truth:** approved and proposed project documents, policies, registers, architecture, code, configuration templates and release artifacts are version-controlled in the repository.
- **Work intake:** tasks, issues, risks, defects, decisions requiring action and change requests are recorded as GitHub Issues or repository-managed registers.
- **Execution:** implementation is performed through branches and pull requests; direct unreviewed changes to the default branch are not the operating norm.
- **Validation:** GitHub Actions / CI workflows run automated checks, tests, schema validation and build validation where configured.
- **Review:** pull requests record proposed changes, discussion, review outcomes, approvals and merge history. Draft status is retained until the required review is complete.
- **Decision record:** material internal decisions are recorded in version-controlled decision logs or linked GitHub issues / pull requests with date, decision-maker, scope, rationale, conditions and evidence.
- **Release control:** releases, tags, deployment configuration and release notes are recorded in GitHub. Production release remains blocked until the required authorization and acceptance evidence exists.
- **Audit trail:** commits, pull requests, issue history, workflow runs, release records and repository access events provide the project change history, subject to GitHub's actual retention and audit capabilities.

Email, chat, meetings or verbal directions may communicate an instruction, but material project decisions and changes must be transcribed into the GitHub record before they are treated as controlled project baseline. No external workspace is to become a competing source of truth.

## 3. External systems and services

"GitHub-only" means GitHub is the exclusive project work and control platform; it does not mean that every external legal, financial, regulatory, field or operational activity can be lawfully performed inside GitHub.

External systems, APIs, cloud services, financial institutions, government platforms, data providers, field devices or third-party tools may only be connected where:
1. the integration is necessary and within the approved project scope;
2. the competent system/data owner has provided written authorization;
3. legal basis, data-sharing terms, privacy, security and retention requirements are documented;
4. credentials are stored in approved secret-management facilities and never committed to source control;
5. the integration is documented, least-privilege, logged, tested and reversible; and
6. the Project Owner's internal direction and any applicable competent-authority approvals are recorded.

Until those prerequisites are met, no live external integration is assumed or authorized. GitHub repository artifacts must not contain credentials, personal data, confidential financial assumptions, restricted government data or sensitive infrastructure details.

## 4. Decision and escalation discipline

- Internal project direction and prioritization: Ferdynand Marthing, Project Owner / Central Project Lead.
- Delegated workstream execution: only after a written appointment or explicit recorded delegation; otherwise role remains TBD.
- Statutory, regulatory, land, environmental, public finance and procurement approvals: the competent authority or legally accountable entity.
- Independent assurance: an appointed, competent and conflict-free provider; delivery contributors cannot self-certify independent assurance.
- Stop-work: any person may escalate an imminent safety, security, rights, integrity or legal concern through the repository's issue/escalation process; work in the affected scope remains on hold until the authorized decision-maker records a safe and lawful restart decision.

Where an instruction conflicts with law, a binding regulator direction, a material human-rights or safety safeguard, or a valid stop-work control, the conflict must be escalated and the affected activity held. GitHub records the issue and decision; it does not override law or create authority.

## 5. Mandatory GitHub record format for material decisions

Each material decision record must include:

- Decision ID and linked project / work package IDs.
- Date, author and decision-maker.
- Decision statement and scope.
- Basis of authority and applicable delegation, if any.
- Evidence links and version references.
- Alternatives considered and rationale.
- Conditions, exclusions, dependencies and expiry/review date.
- Risk and safeguard implications.
- Implementation owner (or TBD).
- Related issue, pull request, commit and release references.

## 6. Current role and approval status

- Project Owner / Central Project Lead: **Ferdynand Marthing**.
- PMO and register custodians: **TBD until appointed in writing**.
- Domain PICs: **TBD until appointed in writing**.
- Independent assurance provider: **Not appointed**.
- Government mandate, statutory authorization, project permits, land rights, funding approvals and procurement awards: **not inferred or represented by this directive**.
- GitHub branch protection, required reviewers, CODEOWNERS and production release restrictions: must be verified and configured by a repository administrator; do not assume these controls are active until evidence is recorded.

## 7. Acceptance and compliance

This directive is implemented as an internal project-control baseline when it is reviewed and accepted through the repository's documented process. All future NRIAMP project artifacts should reference this directive and preserve its central-command and GitHub-only operating model.

**Final control statement:** All internal NRIAMP work proceeds under Ferdynand Marthing's direction and is managed through GitHub as the sole project workspace and system of record. No repository action, merge, CI result or Project Owner instruction substitutes for approvals that law assigns to a competent external authority.
