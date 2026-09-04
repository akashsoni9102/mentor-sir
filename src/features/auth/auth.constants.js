export const ROLES = Object.freeze({
  STUDENT: "STUDENT",
  MENTOR: "MENTOR",
  ADMIN: "ADMIN",
});

export function normalizeRole(role) {
  const value = typeof role === "string" ? role : role?.name;
  return (value || "").toUpperCase();
}

export function roleLabel(role) {
  return normalizeRole(role) === ROLES.MENTOR ? "Mentor" : "Student";
}
