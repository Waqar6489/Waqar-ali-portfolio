import type { TiptapNode } from "@/components/shared/RichText";

/** Plain text (blank-line separated paragraphs) <-> minimal Tiptap doc, until the full editor is used. */
export function plainToDoc(textValue: string): TiptapNode {
  const paras = textValue.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return { type: "doc", content: paras.map((p) => ({ type: "paragraph", content: [{ type: "text", text: p }] })) };
}
export function docToPlain(doc: TiptapNode | null | undefined): string {
  if (!doc?.content) return "";
  const plain = (n: TiptapNode): string => n.text ?? (n.content ?? []).map(plain).join("");
  return doc.content.map(plain).join("\n\n");
}
