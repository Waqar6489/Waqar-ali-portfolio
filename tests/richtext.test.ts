import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { RichText, getToc, type TiptapNode } from "@/components/shared/RichText";

const html = (doc: TiptapNode) => renderToStaticMarkup(createElement(RichText, { doc }));
const para = (...content: TiptapNode[]): TiptapNode => ({ type: "paragraph", content });
const doc = (...content: TiptapNode[]): TiptapNode => ({ type: "doc", content });
const txt = (text: string, marks?: TiptapNode["marks"]): TiptapNode => ({ type: "text", text, marks });

test("script text is escaped, never injected as markup", () => {
  const out = html(doc(para(txt("<script>alert(1)</script>"))));
  assert.ok(!out.includes("<script>")); assert.ok(out.includes("&lt;script&gt;"));
});
test("dangerous link protocols are dropped, text is kept", () => {
  for (const href of ["javascript:alert(1)", "data:text/html;base64,AAAA", "vbscript:x", "JaVaScRiPt:alert(1)"]) {
    const out = html(doc(para(txt("click", [{ type: "link", attrs: { href } }]))));
    assert.ok(!out.includes("<a "), `link kept for ${href}`); assert.ok(out.includes("click"));
  }
});
test("safe links get rel protection; mailto and relative links are allowed", () => {
  const ext = html(doc(para(txt("x", [{ type: "link", attrs: { href: "https://example.com" } }]))));
  assert.ok(ext.includes('rel="noopener noreferrer nofollow"')); assert.ok(ext.includes('target="_blank"'));
  assert.ok(html(doc(para(txt("m", [{ type: "link", attrs: { href: "mailto:a@b.co" } }])))).includes("mailto:a@b.co"));
  assert.ok(html(doc(para(txt("r", [{ type: "link", attrs: { href: "/about" } }])))).includes('href="/about"'));
});
test("unknown node types (iframe, script, html) are dropped with their content", () => {
  const out = html(doc({ type: "iframe", attrs: { src: "https://evil.example" }, content: [para(txt("secret"))] }, para(txt("kept"))));
  assert.ok(!out.includes("iframe")); assert.ok(!out.includes("secret")); assert.ok(out.includes("kept"));
});
test("images from outside our storage are dropped", () => {
  const out = html(doc({ type: "image", attrs: { src: "https://evil.example/x.png", alt: "x" } }));
  assert.ok(!out.includes("<img") && !out.includes("<figure"));
});
test("callouts only render allowlisted variants", () => {
  assert.ok(html(doc({ type: "callout", attrs: { variant: "challenge" }, content: [para(txt("c"))] })).includes("challenge"));
  assert.equal(html(doc({ type: "callout", attrs: { variant: "<b>x" }, content: [para(txt("c"))] })), "<div></div>");
});
test("headings: unique ids, TOC lists only H2 and H3", () => {
  const h = (level: number, t: string): TiptapNode => ({ type: "heading", attrs: { level }, content: [txt(t)] });
  const d = doc(h(1, "Title"), h(2, "Setup"), h(3, "Setup"), h(2, "Setup"), h(4, "Deep"));
  const toc = getToc(d);
  assert.deepEqual(toc.map((t) => t.id), ["setup", "setup-2", "setup-3"]);
  assert.deepEqual(toc.map((t) => t.level), [2, 3, 2]);
  assert.ok(html(d).includes('id="setup-2"'));
});
test("text alignment is applied only from an allowlist", () => {
  assert.ok(html(doc({ type: "paragraph", attrs: { textAlign: "center" }, content: [txt("a")] })).includes("text-center"));
  assert.ok(!html(doc({ type: "paragraph", attrs: { textAlign: "javascript:x" }, content: [txt("a")] })).includes("javascript"));
});
test("null document renders nothing", () => assert.equal(html(null as unknown as TiptapNode), ""));
