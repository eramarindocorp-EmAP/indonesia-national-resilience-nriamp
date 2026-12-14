import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const file = new URL("../data/master-register.json", import.meta.url);
const data = JSON.parse(await readFile(file, "utf8"));
assert.equal(data.meta?.data_status, "Initial planning register; validation required");
assert.equal(data.programs?.length, 10, "Expected 10 program clusters");
assert.equal(data.regions?.length, 6, "Expected 6 regional candidates");
assert.equal(data.projects?.length, 111, "Expected 111 project records");
const programIds = new Set(data.programs.map(p => p.id));
assert.equal(programIds.size, data.programs.length, "Program IDs must be unique");
const projectIds = new Set();
for (const [index, project] of data.projects.entries()) {
  const at = "projects[" + index + "]";
  assert.ok(project["Project ID"], at + ": Project ID required");
  assert.ok(!projectIds.has(project["Project ID"]), at + ": duplicate Project ID");
  projectIds.add(project["Project ID"]);
  assert.ok(programIds.has(project["Program ID"]), at + ": unknown Program ID");
  for (const key of ["Project Name","Region","Project Type","Investment Gate","Project Status","Funding Status","Approval Status"]) {
    assert.ok(project[key] !== undefined && project[key] !== "", at + ": " + key + " required");
  }
  assert.match(project["Investment Gate"], /^G[0-9]$/, at + ": invalid investment gate");
  assert.ok(["Not approved","Pending","Approved"].includes(project["Approval Status"]), at + ": unexpected approval state");
  assert.ok(project["CAPEX (IDR)"] === null || Number.isFinite(project["CAPEX (IDR)"]), at + ": CAPEX must be null or numeric");
  assert.ok(project["Annual OPEX (IDR)"] === null || Number.isFinite(project["Annual OPEX (IDR)"]), at + ": OPEX must be null or numeric");
}
for (const region of data.regions) {
  assert.ok(region.id && region.province && region.area && region.anchor, "Regional candidate fields must be complete");
  assert.match(region.status, /Candidate/i, "Regional entries must remain marked as candidates");
}
console.log("NRIAMP validation passed: " + data.projects.length + " projects, " + data.programs.length + " programs, " + data.regions.length + " regional candidates.");

const migration = await readFile(new URL("../database/migrations/001_nriamp_core_schema.sql", import.meta.url), "utf8");
for (const table of ["organizations","users","roles","user_roles","regions","programs","projects","project_gate_reviews","approval_decisions","project_risks","assets","document_register","audit_events"]) {
  assert.match(migration, new RegExp("CREATE TABLE IF NOT EXISTS " + table + "\\b"), "Missing core table: " + table);
}
assert.match(migration, /CREATE TRIGGER trg_audit_events_immutable/, "Audit immutability trigger required");
assert.match(migration, /BEFORE UPDATE OR DELETE ON audit_events/, "Audit events must be append-only");
console.log("NRIAMP schema baseline checks passed.");
