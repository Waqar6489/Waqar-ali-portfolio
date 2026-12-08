import test from "node:test";
import assert from "node:assert/strict";
import { docToPlain, plainToDoc } from "@/lib/admin/tiptap";

test("plain text round-trips through a Tiptap document", () => {
  const text = "First paragraph.\n\nSecond paragraph.";
  assert.equal(docToPlain(plainToDoc(text)), text);
});
test("handles empty and missing documents", () => {
  assert.equal(docToPlain(null), ""); assert.equal(docToPlain(undefined), ""); assert.equal(docToPlain(plainToDoc("")), "");
});
test("plainToDoc builds a valid doc node", () => {
  const d = plainToDoc("a\n\nb"); assert.equal(d.type, "doc"); assert.equal(d.content?.length, 2);
});
