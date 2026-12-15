# NRIAMP Regional GIS and Monitoring Standard

**Status:** Proposed technical and governance standard — adoption pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**GIS / Data / Regional PICs:** TBD  
**Independent assurance:** Appointment pending

## 1. Purpose and limits

Define how NRIAMP records candidate regions, project geographies, spatial evidence, monitoring boundaries, and map publication. GIS is a decision-support and monitoring layer, not proof of land ownership, permit, concession, government designation, site availability, or project approval.

All current regional entries remain candidate planning areas until documentary verification and authorized decisions are recorded. Coordinates and sensitive infrastructure details must not be added to the public repository without classification and release approval.

## 2. Spatial data governance

Every spatial dataset must have:
- Dataset ID, title, purpose, data owner, steward, originating organization and contact channel;
- Geometry type, coordinate reference system (CRS), datum, units, scale/resolution and capture method;
- Source citation, source date, collection date, processing history and version;
- Accuracy/uncertainty statement and known limitations;
- Classification, lawful basis, license/usage restrictions and permitted audience;
- Quality checks, reviewer, last verified date and next review date;
- Retention period and archival/deletion rules.

Use a documented CRS. Store authoritative geometry in a controlled spatial database with explicit SRID; do not assume that coordinates supplied by third parties are WGS84. Convert to WGS84 only for interoperable display/export, retaining source CRS and transformation metadata.

## 3. Geographic hierarchy and identity

Use stable identifiers for country, province, district/city, subdistrict, village, candidate area, site, corridor, and asset as applicable. Store official administrative codes and the source/version of the boundary dataset. Never use a place name alone as a unique key.

A project may relate to multiple regions, sites, corridors, and administrative units. Use explicit relationship records with effective dates and relationship types. Do not infer legal boundaries from map overlays.

## 4. Site and geometry status

Keep separate fields for:
- **Geography status:** National / Province / District / Local / Site / Corridor.
- **Planning status:** Candidate / Under assessment / Shortlisted / Proposed.
- **Legal/site status:** Unverified / Due diligence in progress / Rights evidenced / Restricted / Unavailable.
- **Approval status:** Not approved / Pending / Approved / Rejected, linked to a competent-authority decision record.
- **Spatial quality:** Unverified / Source checked / Field checked / Surveyed / Independently validated.

A candidate polygon, pin, or corridor must never be labelled “secured”, “owned”, “approved”, or “operational” without evidence. A point used only as a locator must be explicitly identified as approximate.

## 5. Spatial quality assurance

Minimum checks before use:
1. Geometry parses and is valid; self-intersections and invalid rings are detected.
2. Coordinates fall within plausible geographic bounds and match the declared CRS.
3. Geometry has a stable feature ID and valid project/region relationship.
4. Duplicate, overlapping, sliver, gap, and topology checks are performed where relevant.
5. Positional accuracy and scale are appropriate to the decision being supported.
6. Source date and update cycle are visible; stale datasets are flagged.
7. Field verification and survey records are distinguished from desk-based estimates.
8. Sensitive coordinates are generalized, masked, or withheld from public outputs as required.

Do not treat satellite imagery, public map tiles, or an indicative pin as a cadastral survey or legal boundary determination.

## 6. Regional monitoring indicators

Each indicator requires a definition, unit, geography, baseline date, target period, source, frequency, data owner, validation rule, and confidence/quality flag. Example indicator families:
- Food and agriculture: production, yield, post-harvest loss, storage and market access.
- Health and nutrition: service coverage, supply availability and cold-chain reliability.
- Logistics: corridor access, travel time methodology, throughput and disruption days.
- Energy and water: service availability, capacity, reliability and resilience.
- Digital infrastructure: service coverage, uptime and verified connectivity.
- Community resilience: preparedness coverage, response capability and recovery indicators.
- Environmental/social safeguards: commitments, monitoring results, grievance status and remediation.

Sensitive personal, beneficiary, household, community-grievance, and security information must be held in appropriately restricted systems and aggregated before public mapping.

## 7. Map publication rules

Public map layers require data-owner and publication approval. The map must show:
- Last data update and source attribution;
- Candidate/proposed/approved distinctions;
- Accuracy and scale limitations;
- Missing or incomplete coverage;
- Legend, units, CRS where relevant, and methodology;
- Disclaimer that planning layers do not establish legal rights or government approval.

Do not publish critical infrastructure vulnerabilities, detailed security layouts, protected ecological or cultural locations, personal addresses, or sensitive community information.

## 8. Monitoring and change control

A spatial change request records feature ID, prior version, proposed geometry/attribute changes, source, reason, submitter, review, approval and effective date. Preserve historical versions and avoid destructive overwrites. Material boundary or location changes trigger project re-screening for legal, environmental/social, safety, security, cost and schedule impacts.

## 9. GIS service and integration controls

Future GIS services must:
- Authenticate and authorize every non-public layer request;
- Enforce organization, project and dataset scope server-side;
- Apply default deny and least privilege;
- Validate filters, geometry and query limits;
- Avoid exposing raw database credentials or privileged service URLs;
- Log sensitive-layer access and exports;
- Use rate limits, TLS, secure secrets and monitored service accounts;
- Separate public tiles from restricted feature services;
- Provide export controls and watermarking where appropriate.

No production GIS endpoint, external government integration, or live data feed is authorized by this document.

## 10. Acceptance criteria

Before operational use: appoint Data Owner/Steward and GIS PIC; approve authoritative datasets and licenses; complete CRS and metadata inventory; classify layers; establish controlled spatial storage; test geometry and access controls; verify map labels against project approvals; complete privacy, security, legal and safeguards review; and obtain documented release approval.
