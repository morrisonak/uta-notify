import { expect, test } from "bun:test";
import { getAssignableRoles, hasPermission } from "../src/lib/permissions";

test("permission checks only require role and custom permissions", () => {
  const viewer = { role: "viewer", permissions: null } as const;
  expect(hasPermission(viewer, "incidents.view")).toBe(true);
  expect(hasPermission(viewer, "users.manage_roles")).toBe(false);
  expect(getAssignableRoles(viewer)).toEqual([]);
  expect(getAssignableRoles({ role: "admin", permissions: null })).toContain("viewer");
});

test("missing users and invalid custom permissions do not grant access", () => {
  expect(hasPermission(null, "users.manage_roles")).toBe(false);
  expect(hasPermission({ role: "viewer", permissions: "invalid" }, "users.manage_roles")).toBe(false);
});
