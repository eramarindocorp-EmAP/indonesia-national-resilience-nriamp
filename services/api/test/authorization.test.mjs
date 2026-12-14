import test from "node:test";
import assert from "node:assert/strict";
import {
  hasAnyRole,
  isWithinOrganization,
  canAccessOrganization
} from "../src/authorization.mjs";

const principal = Object.freeze({
  userId: "user-1",
  organizationId: "org-a",
  roles: ["PROJECT_REVIEWER"]
});

test("role check allows a matching assigned role", () => {
  assert.equal(hasAnyRole(principal, ["PROJECT_REVIEWER"]), true);
});

test("role check denies absent roles and malformed principals", () => {
  assert.equal(hasAnyRole(principal, ["FINANCE_APPROVER"]), false);
  assert.equal(hasAnyRole(null, ["PLATFORM_ADMIN"]), false);
});

test("organization scope is exact and fail-closed", () => {
  assert.equal(isWithinOrganization(principal, "org-a"), true);
  assert.equal(isWithinOrganization(principal, "org-b"), false);
  assert.equal(isWithinOrganization(null, "org-a"), false);
});

test("cross-organization access requires an explicitly assigned elevated role", () => {
  assert.equal(canAccessOrganization(principal, "org-b"), false);
  const admin = { ...principal, roles: ["PLATFORM_ADMIN"] };
  assert.equal(canAccessOrganization(admin, "org-b", ["PLATFORM_ADMIN"]), true);
});
