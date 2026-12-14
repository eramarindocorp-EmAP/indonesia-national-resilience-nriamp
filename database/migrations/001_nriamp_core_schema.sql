-- NRIAMP core data model
-- PostgreSQL 13+. Provider-neutral migration; deployment and identity integration
-- must be configured separately. Do not place secrets or confidential production
-- data in this repository.
BEGIN;

CREATE SCHEMA IF NOT EXISTS nriamp;
SET search_path TO nriamp, public;

CREATE TABLE IF NOT EXISTS organizations (
  organization_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  legal_name text NOT NULL,
  organization_type text NOT NULL CHECK (organization_type IN
    ('public_authority','private_partner','cooperative','operator','auditor','other')),
  country_code char(2) NOT NULL DEFAULT 'ID',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  user_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES organizations(organization_id),
  identity_issuer text NOT NULL,
  identity_subject text NOT NULL,
  display_name text,
  email text,
  account_status text NOT NULL DEFAULT 'pending'
    CHECK (account_status IN ('pending','active','suspended','revoked')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (identity_issuer, identity_subject)
);

CREATE TABLE IF NOT EXISTS roles (
  role_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role_code text NOT NULL UNIQUE,
  role_name text NOT NULL,
  description text,
  is_privileged boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id uuid NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
  role_id uuid NOT NULL REFERENCES roles(role_id) ON DELETE RESTRICT,
  granted_by uuid REFERENCES users(user_id) ON DELETE RESTRICT,
  granted_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  PRIMARY KEY (user_id, role_id),
  CHECK (expires_at IS NULL OR expires_at > granted_at)
);

CREATE TABLE IF NOT EXISTS regions (
  region_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  region_code text NOT NULL UNIQUE,
  region_name text NOT NULL,
  province_name text,
  locality_name text,
  candidate_status text NOT NULL DEFAULT 'candidate'
    CHECK (candidate_status IN ('candidate','under_assessment','approved','rejected','inactive')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS programs (
  program_id text PRIMARY KEY,
  program_name text NOT NULL,
  program_category text NOT NULL CHECK (program_category IN ('national_program','enabler')),
  description text,
  lifecycle_status text NOT NULL DEFAULT 'draft'
    CHECK (lifecycle_status IN ('draft','under_review','approved','active','suspended','closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  project_id text PRIMARY KEY,
  program_id text NOT NULL REFERENCES programs(program_id) ON DELETE RESTRICT,
  region_id uuid REFERENCES regions(region_id) ON DELETE RESTRICT,
  project_name text NOT NULL,
  project_description text,
  project_status text NOT NULL DEFAULT 'proposed'
    CHECK (project_status IN ('proposed','screening','feasibility','under_review','approved','procurement','implementation','operational','suspended','closed','rejected')),
  current_gate text NOT NULL DEFAULT 'G0'
    CHECK (current_gate IN ('G0','G1','G2','G3','G4','G5','G6','G7','G8','G9')),
  approval_status text NOT NULL DEFAULT 'not_approved'
    CHECK (approval_status IN ('not_approved','pending','approved','rejected','withdrawn')),
  data_classification text NOT NULL DEFAULT 'internal'
    CHECK (data_classification IN ('public','internal','confidential','restricted')),
  proposed_capex numeric(20,2) CHECK (proposed_capex IS NULL OR proposed_capex >= 0),
  proposed_opex_annual numeric(20,2) CHECK (proposed_opex_annual IS NULL OR proposed_opex_annual >= 0),
  currency_code char(3) NOT NULL DEFAULT 'IDR',
  sponsor_organization_id uuid REFERENCES organizations(organization_id),
  created_by uuid REFERENCES users(user_id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS project_gate_reviews (
  review_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text NOT NULL REFERENCES projects(project_id) ON DELETE RESTRICT,
  gate_code text NOT NULL CHECK (gate_code IN ('G0','G1','G2','G3','G4','G5','G6','G7','G8','G9')),
  review_status text NOT NULL CHECK (review_status IN ('not_started','in_progress','passed','conditional','failed','returned')),
  reviewer_user_id uuid REFERENCES users(user_id),
  reviewed_at timestamptz,
  decision_summary text,
  evidence_reference text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS approval_decisions (
  decision_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text NOT NULL REFERENCES projects(project_id) ON DELETE RESTRICT,
  decision_type text NOT NULL CHECK (decision_type IN ('program_sponsorship','technical','financial','legal','environmental_social','procurement','investment_commitment','operational_acceptance')),
  decision_status text NOT NULL CHECK (decision_status IN ('pending','approved','rejected','conditional','withdrawn')),
  decision_maker_user_id uuid REFERENCES users(user_id),
  decision_maker_organization_id uuid REFERENCES organizations(organization_id),
  decision_date timestamptz,
  conditions text,
  evidence_reference text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS project_risks (
  risk_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text NOT NULL REFERENCES projects(project_id) ON DELETE RESTRICT,
  risk_category text NOT NULL,
  risk_description text NOT NULL,
  likelihood smallint CHECK (likelihood BETWEEN 1 AND 5),
  impact smallint CHECK (impact BETWEEN 1 AND 5),
  mitigation_owner uuid REFERENCES users(user_id),
  mitigation_plan text,
  risk_status text NOT NULL DEFAULT 'open'
    CHECK (risk_status IN ('open','mitigating','accepted','closed')),
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS assets (
  asset_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text REFERENCES projects(project_id) ON DELETE RESTRICT,
  asset_code text NOT NULL UNIQUE,
  asset_name text NOT NULL,
  asset_category text NOT NULL,
  asset_status text NOT NULL DEFAULT 'planned'
    CHECK (asset_status IN ('planned','under_construction','commissioned','operational','maintenance','decommissioned','disposed')),
  owner_organization_id uuid REFERENCES organizations(organization_id),
  operator_organization_id uuid REFERENCES organizations(organization_id),
  commissioning_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS document_register (
  document_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text REFERENCES projects(project_id) ON DELETE RESTRICT,
  document_type text NOT NULL,
  document_title text NOT NULL,
  document_version text NOT NULL,
  classification text NOT NULL DEFAULT 'internal'
    CHECK (classification IN ('public','internal','confidential','restricted')),
  storage_reference text NOT NULL,
  checksum_sha256 char(64),
  uploaded_by uuid REFERENCES users(user_id),
  uploaded_at timestamptz NOT NULL DEFAULT now(),
  supersedes_document_id uuid REFERENCES document_register(document_id)
);

CREATE TABLE IF NOT EXISTS audit_events (
  audit_event_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  occurred_at timestamptz NOT NULL DEFAULT now(),
  actor_user_id uuid REFERENCES users(user_id),
  actor_organization_id uuid REFERENCES organizations(organization_id),
  action_code text NOT NULL,
  entity_type text NOT NULL,
  entity_key text NOT NULL,
  request_id text,
  outcome text NOT NULL CHECK (outcome IN ('success','denied','failure')),
  change_summary jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_projects_program_status ON projects(program_id, project_status);
CREATE INDEX IF NOT EXISTS idx_projects_region ON projects(region_id);
CREATE INDEX IF NOT EXISTS idx_projects_gate_approval ON projects(current_gate, approval_status);
CREATE INDEX IF NOT EXISTS idx_gate_reviews_project ON project_gate_reviews(project_id, gate_code, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_approvals_project ON approval_decisions(project_id, decision_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_risks_project_status ON project_risks(project_id, risk_status);
CREATE INDEX IF NOT EXISTS idx_assets_project_status ON assets(project_id, asset_status);
CREATE INDEX IF NOT EXISTS idx_documents_project ON document_register(project_id, document_type);
CREATE INDEX IF NOT EXISTS idx_audit_entity_time ON audit_events(entity_type, entity_key, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_actor_time ON audit_events(actor_user_id, occurred_at DESC);

-- Audit events are append-only. Administrative retention/export procedures must
-- be separately governed; application roles should not receive UPDATE/DELETE.
CREATE OR REPLACE FUNCTION reject_audit_event_mutation()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit_events is append-only';
END;
$$;

DROP TRIGGER IF EXISTS trg_audit_events_immutable ON audit_events;
CREATE TRIGGER trg_audit_events_immutable
BEFORE UPDATE OR DELETE ON audit_events
FOR EACH ROW EXECUTE FUNCTION reject_audit_event_mutation();

COMMIT;
