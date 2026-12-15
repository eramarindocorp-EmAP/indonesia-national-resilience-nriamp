# NRIAMP GIS Integration Architecture and Geospatial Data Control Standard

**Status:** Proposed target architecture — adoption and implementation pending  
**Project Owner / Central Project Lead:** Ferdynand Marthing  
**GIS / Data / Regional Operations PICs:** TBD  
**Independent geospatial, privacy and security review:** Not yet appointed

## 1. Purpose and scope

Define a controlled architecture for geospatial information used in portfolio screening, regional planning, project monitoring, safeguards, infrastructure context and executive reporting. This is a design standard only. It does not establish site ownership, land rights, permits, concessions, project approval, government endorsement, funding or authority to access third-party datasets.

All mapped project locations must retain their evidence status: candidate, indicative, surveyed, verified, approved or operational. A map marker is not proof of title, boundary, availability, consent or authorization.

## 2. Architecture principles

- **Evidence before geometry:** every material feature must have a source, date, custodian and verification status.
- **Authoritative source:** prefer legally authoritative and fit-for-purpose sources; record limitations where unavailable.
- **Coordinate reference integrity:** store source CRS and transformation history; never silently relabel coordinates.
- **Purpose limitation:** collect and publish only the spatial precision needed for an approved purpose.
- **Versioned truth:** preserve source snapshots, revisions and change history.
- **Least privilege:** restrict sensitive infrastructure, security, personal and community data.
- **Interoperability:** use documented open formats and versioned service contracts.
- **Human review:** automated validation flags issues but does not confer legal or survey certification.

## 3. Logical geospatial architecture

Proposed logical layers:

1. **Source registry:** dataset owner, origin, license, legal basis, update cadence and restrictions.
2. **Ingestion and quarantine:** file/API intake, malware scanning, schema checks and provenance capture.
3. **Normalization:** CRS verification, geometry validation, field mapping, units and controlled vocabulary.
4. **Quality and review:** topology, completeness, positional accuracy, temporal validity and reviewer disposition.
5. **Geospatial repository:** versioned features, metadata, lineage, access labels and immutable change events.
6. **Service layer:** approved query, tile, feature and export interfaces with server-side authorization.
7. **Presentation:** internal maps, analytical layers and separately approved public map products.
8. **Audit and monitoring:** access, export, changes, failed validation and publication records.

This is a logical architecture, not an approved technology selection or deployed service.

## 4. Supported data formats and contracts

Candidate formats, subject to project requirements and licensing:

- GeoJSON for interoperable vector exchange and web mapping;
- GeoPackage for portable spatial datasets;
- CSV with explicit coordinate fields for controlled tabular exchange;
- GeoTIFF/Cloud Optimized GeoTIFF for approved raster use;
- WMS/WFS/OGC API Features or equivalent versioned services where authorized.

Every exchange contract must specify schema version, geometry type, CRS, axis order, coordinate units, required properties, null semantics, timestamp/time zone, classification, source reference, license and validation rules.

Do not infer EPSG:4326 merely because coordinates appear to be longitude/latitude. Record the actual source CRS and a reproducible transformation when known.

## 5. Minimum feature metadata

Each feature or dataset should include:

- Stable feature and dataset identifiers;
- Feature type and approved domain;
- Source organization, custodian and source reference;
- Collection/publication date and effective period;
- Original CRS and normalized CRS;
- Geometry type and coordinate precision;
- Positional accuracy and method, if known;
- Verification status and reviewer evidence;
- Legal/license basis and permitted use;
- Classification, access scope and retention category;
- Version, supersession link and change reason;
- Data-quality status and known limitations.

Unknown accuracy, ownership, boundary status or legal status must remain explicitly unknown; do not replace unknown values with assumptions.

## 6. Quality assurance

Apply fit-for-purpose checks, including:

- Valid geometry and coordinate range;
- Correct geometry type and required attributes;
- CRS declaration and transformation reproducibility;
- Duplicate identifiers and duplicate geometries;
- Self-intersections, invalid rings and topology errors;
- Gaps, overlaps and boundary consistency where relevant;
- Temporal validity and stale-source flags;
- Positional accuracy against an appropriate reference;
- Completeness, null rates and controlled vocabulary;
- Source/license and classification completeness.

Define tolerances by dataset purpose and scale. Do not apply a universal accuracy threshold. Record validation tool/version, run date, results, exceptions and disposition.

## 7. Security, privacy and publication

- Enforce organization, project, dataset and action scope server-side.
- Separate public, internal, confidential and restricted spatial layers.
- Generalize, aggregate or suppress precise locations where disclosure could harm people, protected sites, critical infrastructure or security operations.
- Do not publish personal household locations, protected grievances, sensitive community information or restricted infrastructure coordinates.
- Restrict bulk exports and log privileged queries and downloads.
- Apply encryption, retention, secure deletion and incident response controls.
- Review re-identification risk when combining spatial and non-spatial datasets.

Public release requires data-owner approval, legal/privacy/security review, safeguards review where relevant, and an auditable publication decision.

## 8. Integration lifecycle

Every proposed integration must have an owner, purpose, lawful basis, source authority, data-sharing agreement where required, data contract, authentication, authorization, rate limits, monitoring, error handling, retention and termination process.

Integration stages:
1. Register source and purpose.
2. Verify authority, license and legal basis.
3. Complete privacy, security and safeguards screening.
4. Approve schema and data contract.
5. Test using synthetic or appropriately masked data.
6. Validate quality and reconcile source totals/coverage.
7. Obtain explicit operational approval.
8. Monitor freshness, failures, changes and access.
9. Suspend or terminate when authorization expires or risk becomes unacceptable.

No government, cadastral, land registry, utility, defense, supplier or third-party connection is authorized by this document.

## 9. Map presentation rules

Every map should disclose, as applicable: source, date, CRS, scale, legend, verification status, limitations, coverage gaps and last refresh. Distinguish candidate locations from surveyed or approved locations using clear symbology and labels. Avoid visual treatments that imply legal boundaries or government endorsement when these are not established.

Maps used for decisions must link features to evidence and preserve the map/data version used in the decision record.

## 10. Adoption and release gates

Before operational use, approve:
- Geospatial data owner and steward assignments;
- Authoritative source and licensing register;
- CRS and transformation policy;
- Schema and metadata catalogue;
- Quality tolerances by dataset type;
- Classification, access and retention rules;
- Hosting, backup and disaster recovery;
- Integration and publication approvals;
- Privacy, security and safeguards assessments;
- Monitoring, incident response and independent review.

PICs, source integrations, accuracy tolerances, technology selections and production endpoints remain TBD until formally approved.
