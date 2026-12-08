import test from "node:test";
import assert from "node:assert/strict";
import { sniffMime } from "@/lib/admin/upload";

const bytes = (...n: number[]) => Uint8Array.from([...n, ...new Array(16).fill(0)]);
const ascii = (s: string) => Uint8Array.from([...s].map((c) => c.charCodeAt(0)).concat(new Array(16).fill(0)));

test("recognises allowed types by magic bytes", () => {
  assert.equal(sniffMime(bytes(0xff, 0xd8, 0xff, 0xe0)), "image/jpeg");
  assert.equal(sniffMime(bytes(0x89, 0x50, 0x4e, 0x47)), "image/png");
  assert.equal(sniffMime(ascii("%PDF-1.7")), "application/pdf");
  assert.equal(sniffMime(Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])), "image/webp");
});
test("rejects disguised or unsupported files", () => {
  assert.equal(sniffMime(ascii("MZ\x90\x00")), null);                 // Windows executable renamed to .jpg
  assert.equal(sniffMime(ascii("<script>alert(1)</script>")), null);  // HTML/JS
  assert.equal(sniffMime(ascii("<svg xmlns=")), null);                // SVG can carry scripts: not allowed
  assert.equal(sniffMime(ascii("GIF89a")), null);                     // not in the allowlist
  assert.equal(sniffMime(new Uint8Array(0)), null);
  assert.equal(sniffMime(Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x41, 0x56, 0x45])), null); // RIFF/WAVE is not WebP
});
