/**
 * Small, deterministic authorization primitives for domain routes.
 * Call these from each protected handler; authentication alone is not authorization.
 */
export function hasAnyRole(principal, allowedRoles) {
  if (!principal || !Array.isArray(principal.roles) || !Array.isArray(allowedRoles)) return false;
  return allowedRoles.some((role) => principal.roles.includes(role));
}

export function isWithinOrganization(principal, organizationId) {
  return Boolean(
    principal &&
    typeof principal.organizationId === "string" &&
    typeof organizationId === "string" &&
    principal.organizationId === organizationId
  );
}

export function canAccessOrganization(principal, organizationId, crossOrganizationRoles = []) {
  if (!principal || !organizationId) return false;
  return isWithinOrganization(principal, organizationId) ||
    hasAnyRole(principal, crossOrganizationRoles);
}
