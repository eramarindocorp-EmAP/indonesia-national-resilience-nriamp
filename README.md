# NRIAMP — National Resilience Master Control Dashboard

**Indonesia National Resilience Master Plan 2027–2045**  
Eramarindo Corporation · Public planning prototype · Draft 1.0

## What is included
- Responsive Executive Portfolio Dashboard.
- 10 program clusters and 6 regional pilot candidates.
- Master Project Register with search and filters.
- CSV export for filtered project records.
- JSON data file separate from the presentation layer.

## Run / deploy
This is a static site. Serve the repository root with a static web server, or enable GitHub Pages using the repository root as the publishing source. Do not rely on opening `index.html` with a `file://` URL because browser JSON-fetch permissions may block data loading.

## Data status and limitations
All project entries are initial planning concepts at G0 / ST-00. No funding, permits, land availability, feasibility approval, construction, operational status, or public-sector mandate is implied.

This public repository contains planning-level data only. Do not add confidential financial assumptions, investor information, personal data, sensitive infrastructure details, credentials, access tokens, or non-public government data.

## Production readiness is not claimed
Authentication, role-based access control, database persistence, audit logs, approval workflows, backup, disaster recovery, and production security are not part of this static prototype. These controls must be designed and tested before operational use.

Government and third-party systems may only be integrated under written authorization and applicable agreements.

## Repository structure
- `index.html` — dashboard.
- `data/master-register.json` — initial program, regional, and project data.
