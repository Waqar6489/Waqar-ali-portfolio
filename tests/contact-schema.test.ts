import test from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "@/schemas/contact";

const valid = { fullName: "Ada Lovelace", email: "ada@example.com", company: "", projectType: "Business Website", budgetRange: "", message: "I need a small business website.", privacyConsent: true, website: "" };

test("accepts a valid enquiry", () => assert.equal(contactSchema.safeParse(valid).success, true));
test("rejects invalid email, short name, short and overlong message", () => {
  assert.equal(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, fullName: "A" }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, message: "short" }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, message: "x".repeat(5001) }).success, false);
});
test("requires privacy consent", () => {
  assert.equal(contactSchema.safeParse({ ...valid, privacyConsent: false }).success, false);
  const { privacyConsent: _omit, ...rest } = valid; void _omit;
  assert.equal(contactSchema.safeParse(rest).success, false);
});
test("rejects unknown project types and a filled honeypot", () => {
  assert.equal(contactSchema.safeParse({ ...valid, projectType: "Hacking" }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, website: "http://spam.example" }).success, false);
});
test("trims whitespace", () => {
  const r = contactSchema.safeParse({ ...valid, fullName: "  Ada Lovelace  " });
  assert.ok(r.success && r.data.fullName === "Ada Lovelace");
});
