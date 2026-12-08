import test from "node:test";
import assert from "node:assert/strict";
import { parseAdminSegment } from "@/config/admin-route";

test("accepts a long lowercase segment", () => {
  assert.equal(parseAdminSegment("a1b2c3d4e5f6-private"), "a1b2c3d4e5f6-private");
});
test("rejects missing, short, uppercase, underscore, leading hyphen, overlong, reserved", () => {
  for (const bad of [undefined, "", "admin", "short-seg", "UPPERCASE-SEGMENT-123", "has_underscore_12345", "-leading-hyphen-123", "a".repeat(65), "case-studies", "has space in it 123"]) {
    assert.equal(parseAdminSegment(bad), null, `should reject ${String(bad)}`);
  }
});
