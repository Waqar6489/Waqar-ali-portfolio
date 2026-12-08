"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import { Node as TNode, mergeAttributes } from "@tiptap/core";
import { TextSelection } from "@tiptap/pm/state";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import {
  AlignCenter, AlignLeft, AlignRight, ArrowDown, ArrowUp, Bold, Code, Code2, Heading1, Heading2, Heading3, Heading4,
  ImageIcon, Italic, Link2, List, ListOrdered, Minus, Pilcrow, Quote, Redo2, Strikethrough, Underline as UnderlineIcon, Undo2, type LucideIcon,
} from "lucide-react";
import { uploadEditorImage } from "@/app/cms/(panel)/editor-upload";

/** Case-study content block: a labelled, styled wrapper around ordinary blocks. */
const Callout = TNode.create({
  name: "callout", group: "block", content: "block+", defining: true,
  addAttributes() {
    return { variant: { default: "challenge", parseHTML: (el) => el.getAttribute("data-callout"), renderHTML: (a) => ({ "data-callout": a.variant }) } };
  },
  parseHTML() { return [{ tag: "aside[data-callout]" }]; },
  renderHTML({ HTMLAttributes }) { return ["aside", mergeAttributes(HTMLAttributes), 0]; },
});

export const CALLOUT_VARIANTS = ["challenge", "objective", "solution", "process", "technology", "result", "quote", "statistics"] as const;
const EMPTY = { type: "doc", content: [{ type: "paragraph" }] };

/** Move the top-level block containing the cursor up or down (section reordering). */
function moveBlock(editor: Editor, dir: -1 | 1) {
  const { state, view } = editor; const { doc, selection } = state;
  const index = selection.$from.index(0); const target = index + dir;
  if (target < 0 || target >= doc.childCount) return;
  const nodes: ReturnType<typeof doc.child>[] = []; doc.forEach((n) => nodes.push(n));
  [nodes[index], nodes[target]] = [nodes[target]!, nodes[index]!];
  const tr = state.tr.replaceWith(0, doc.content.size, nodes);
  let pos = 0; for (let i = 0; i < target; i++) pos += nodes[i]!.nodeSize;
  tr.setSelection(TextSelection.near(tr.doc.resolve(pos + 1)));
  view.dispatch(tr.scrollIntoView()); view.focus();
}

type Btn = { label: string; icon: LucideIcon; run: () => void; active?: boolean; disabled?: boolean };

export function RichEditor({ name, initial, kind, callouts = false }: {
  name: string; initial?: unknown; kind: "blog" | "case-study"; callouts?: boolean;
}) {
  const [json, setJson] = useState(() => JSON.stringify(initial ?? EMPTY));
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false, // avoids SSR hydration mismatch in Next.js
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3, 4] } }), Underline, Callout, Image,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Link.configure({ openOnClick: false, HTMLAttributes: { rel: "noopener noreferrer nofollow" } }),
    ],
    content: (initial as object) ?? EMPTY,
    editorProps: { attributes: { role: "textbox", "aria-multiline": "true", "aria-label": "Rich text content" } },
    onUpdate: ({ editor: e }) => setJson(JSON.stringify(e.getJSON())),
  });
  if (!editor) return <div className="min-h-[22rem] rounded-xl border border-navy/20 bg-white" aria-busy="true" />;

  const c = () => editor.chain().focus();
  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL (https://…). Leave empty to remove the link.", prev ?? "https://");
    if (url === null) return;
    if (url.trim() === "") c().extendMarkRange("link").unsetLink().run();
    else c().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };
  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setMsg("Uploading image…");
    const fd = new FormData(); fd.set("file", file); fd.set("kind", kind);
    const res = await uploadEditorImage(fd);
    if (!res.url) { setMsg(res.error ?? "Upload failed."); return; }
    const alt = window.prompt("Alt text (describe the image for screen readers):", "") ?? "";
    const caption = window.prompt("Caption (optional):", "") ?? "";
    c().setImage({ src: res.url, alt, title: caption || undefined }).run(); setMsg("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const groups: Btn[][] = [
    [
      { label: "Paragraph", icon: Pilcrow, run: () => c().setParagraph().run(), active: editor.isActive("paragraph") },
      { label: "Heading 1", icon: Heading1, run: () => c().toggleHeading({ level: 1 }).run(), active: editor.isActive("heading", { level: 1 }) },
      { label: "Heading 2", icon: Heading2, run: () => c().toggleHeading({ level: 2 }).run(), active: editor.isActive("heading", { level: 2 }) },
      { label: "Heading 3", icon: Heading3, run: () => c().toggleHeading({ level: 3 }).run(), active: editor.isActive("heading", { level: 3 }) },
      { label: "Heading 4", icon: Heading4, run: () => c().toggleHeading({ level: 4 }).run(), active: editor.isActive("heading", { level: 4 }) },
    ],
    [
      { label: "Bold", icon: Bold, run: () => c().toggleBold().run(), active: editor.isActive("bold") },
      { label: "Italic", icon: Italic, run: () => c().toggleItalic().run(), active: editor.isActive("italic") },
      { label: "Underline", icon: UnderlineIcon, run: () => c().toggleUnderline().run(), active: editor.isActive("underline") },
      { label: "Strikethrough", icon: Strikethrough, run: () => c().toggleStrike().run(), active: editor.isActive("strike") },
      { label: "Inline code", icon: Code, run: () => c().toggleCode().run(), active: editor.isActive("code") },
    ],
    [
      { label: "Bullet list", icon: List, run: () => c().toggleBulletList().run(), active: editor.isActive("bulletList") },
      { label: "Numbered list", icon: ListOrdered, run: () => c().toggleOrderedList().run(), active: editor.isActive("orderedList") },
      { label: "Blockquote", icon: Quote, run: () => c().toggleBlockquote().run(), active: editor.isActive("blockquote") },
      { label: "Code block", icon: Code2, run: () => c().toggleCodeBlock().run(), active: editor.isActive("codeBlock") },
      { label: "Horizontal divider", icon: Minus, run: () => c().setHorizontalRule().run() },
    ],
    [
      { label: "Align left", icon: AlignLeft, run: () => c().setTextAlign("left").run(), active: editor.isActive({ textAlign: "left" }) },
      { label: "Align center", icon: AlignCenter, run: () => c().setTextAlign("center").run(), active: editor.isActive({ textAlign: "center" }) },
      { label: "Align right", icon: AlignRight, run: () => c().setTextAlign("right").run(), active: editor.isActive({ textAlign: "right" }) },
    ],
    [
      { label: "Link", icon: Link2, run: setLink, active: editor.isActive("link") },
      { label: "Insert image", icon: ImageIcon, run: () => fileRef.current?.click() },
    ],
    [
      { label: "Undo", icon: Undo2, run: () => c().undo().run(), disabled: !editor.can().undo() },
      { label: "Redo", icon: Redo2, run: () => c().redo().run(), disabled: !editor.can().redo() },
      { label: "Move block up", icon: ArrowUp, run: () => moveBlock(editor, -1) },
      { label: "Move block down", icon: ArrowDown, run: () => moveBlock(editor, 1) },
    ],
  ];

  return (
    <div className="rich-editor overflow-hidden rounded-xl border border-navy/25 bg-white">
      <input type="hidden" name={name} value={json} />
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => onFile(e.target.files?.[0])} />
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-navy/15 bg-surface p-2">
        {groups.map((g, gi) => (
          <div key={gi} className="flex gap-1">
            {g.map(({ label, icon: Icon, run, active, disabled }) => (
              <button key={label} type="button" title={label} aria-label={label} aria-pressed={active ?? undefined} disabled={disabled} onClick={run}
                className={`inline-flex size-10 items-center justify-center rounded-lg text-navy hover:bg-white disabled:opacity-40 ${active ? "bg-navy text-white hover:bg-navy" : ""}`}>
                <Icon aria-hidden className="size-4" />
              </button>
            ))}
          </div>
        ))}
        {callouts && (
          <div className="flex items-center gap-1">
            <label htmlFor={`${name}-block`} className="sr-only">Insert content block</label>
            <select id={`${name}-block`} defaultValue="" title="Wrap selection in a content block" className="min-h-10 rounded-lg border border-navy/25 bg-white px-2 text-sm"
              onChange={(e) => { if (e.target.value) c().wrapIn("callout", { variant: e.target.value }).run(); e.target.value = ""; }}>
              <option value="">Content block…</option>{CALLOUT_VARIANTS.map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
            <button type="button" title="Remove block wrapper" aria-label="Remove block wrapper" onClick={() => c().lift("callout").run()} className="min-h-10 rounded-lg px-2 text-sm font-medium text-navy hover:bg-white">Unwrap</button>
          </div>
        )}
      </div>
      <EditorContent editor={editor} />
      <p role="status" className="px-4 pb-2 text-sm text-muted">{msg}</p>
    </div>
  );
}
