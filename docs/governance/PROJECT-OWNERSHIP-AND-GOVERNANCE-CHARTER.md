# NRIAMP Project Ownership and Governance Charter

**Document status:** Proposed governance record, pending review and approval  
**Effective date:** Upon approval through the repository's governance process  
**Project:** Indonesia National Resilience Master Plan (NRIAMP) 2027–2045

## 1. Project ownership designation

The project governance designation recorded at the direction of the project sponsor is:

- **Project Owner:** Ferdynand Marthing
- **Role:** Project ownership, strategic direction, and accountable sponsorship of NRIAMP.
- **Accountability:** Set strategic objectives and priorities; approve the project charter and material scope changes; appoint or authorize delivery leads; review progress, risk, and assurance findings; and make documented stage-gate decisions.

This repository entry records the project role designation supplied by the project owner. It is not, by itself, evidence of legal title to any company, asset, public authority, funding, concession, or government program. Any such rights or authority must be established separately by applicable legal instruments.

## 2. Governance and delegated responsibilities

| Function | Primary responsibility | Accountability boundary |
|---|---|---|
| Project Owner | Ferdynand Marthing | Strategic direction, sponsorship, priorities, and formal project decisions |
| Project Management Office (PMO) | Coordinate delivery plans, milestones, dependencies, reporting, and risk registers | Operates within approved scope, authority, and budget |
| Technical & Engineering Lead | Architecture, implementation, testing, reliability, and technical documentation | Cannot self-approve independent security assurance |
| Data & Operations Leads | Data stewardship, operational procedures, service controls, and evidence | Must preserve traceability, access controls, and data segregation |
| Independent Security Reviewer | Independently assess threat model, authorization, privacy, security controls, and remediation evidence | Must be independent of implementation and must not review their own work |
| Legal / Compliance / Safeguards Review | Review legal basis, regulatory obligations, privacy, human rights, environmental and social safeguards | Findings and approvals must be documented by authorized qualified parties |

Appointments to delivery, technical, and assurance roles must be recorded with named individuals or teams, scope, authority, and effective dates before those roles are treated as active.

## 3. Decision rights and controls

1. The Project Owner sets strategic direction and approves material project scope and stage-gate decisions.
2. Delivery leads may make operational decisions only within documented delegated authority.
3. Changes affecting security posture, personal data, financial flows, public-sector interfaces, or critical infrastructure require documented impact assessment and appropriate specialist approval before release.
4. No project role may override legal requirements, independent assurance findings, segregation-of-duties controls, or applicable public-sector authorization.
5. Funding, procurement, public reserves, commercial inventory, cooperative accounts, and private funds must remain separately identified, authorized, accounted for, and audited.
6. No project, site, allocation, partnership, or funding source is to be described as approved, awarded, funded, or government-endorsed without documentary evidence from the competent authority.

## 4. Independent assurance requirements

- The Project Owner and implementation team are not substitutes for an independent reviewer.
- The reviewer must be a separate, suitably qualified person or organization with no responsibility for the code or controls being reviewed.
- The review scope must include authentication and authorization, organization and project isolation, API route coverage, audit integrity, secrets handling, data protection, threat modelling, dependency and deployment risks, and remediation verification.
- Findings must be recorded with severity, evidence, owner, remediation plan, due date, and retest result.
- A release must not be represented as security-approved until the independent review is completed and its disposition is formally recorded.

## 5. Current assurance boundary

The repository's passing CI runs demonstrate that the automated checks executed by those workflows passed. They do not establish production readiness, legal approval, independent security approval, or government authorization.

The following remain release gates until supported by verifiable evidence:

- Independent security and privacy review, with remediation and retesting.
- Administrator verification of branch protection, required reviews, and required status checks.
- Route-by-route integration and negative testing of authorization guards.
- Production identity provider, MFA, secrets management, database hardening, backup and restore, monitoring, incident response, and disaster recovery.
- Legal, regulatory, environmental, social, human-rights, and operational acceptance as applicable.
- Formal approval of funding, procurement, project sites, and public-sector interfaces by the competent authorities where required.

## 6. Records and change control

All appointments, delegated authorities, approvals, exceptions, review reports, and stage-gate decisions must be version-controlled or linked to controlled records. Each record should identify the approver, date, scope, evidence, and expiry or review date where relevant.

This charter remains **proposed** until reviewed and approved through the project's documented governance process. Changes to the Project Owner designation require an explicit, traceable amendment approved by the authorized project governance authority.
