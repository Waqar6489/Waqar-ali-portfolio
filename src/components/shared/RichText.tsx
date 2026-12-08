import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Safe renderer for Tiptap JSON. It walks an ALLOWLIST of node and mark types and builds React elements,
 * so untrusted content is never injected as raw HTML. Unknown nodes are dropped, URLs are validated.
 */
export type TiptapNode = {
  type: string; attrs?: Record<string, unknown>; content?: TiptapNode[]; text?: string;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
};

const ALIGN: Record<string, string> = { left: "text-left", center: "text-center", right: "text-right", justify: "text-justify" };
const CALLOUT = new Set(["challenge", "objective", "solution", "process", "technology", "result", "statistics", "quote"]);

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "section";
const plain = (n: TiptapNode): string => n.text ?? (n.content ?? []).map(plain).join("");

function safeHref(href: unknown): string | null {
  if (typeof href !== "string") return null;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  try { const u = new URL(href); return ["http:", "https:", "mailto:"].includes(u.protocol) ? href : null; } catch { return null; }
}
function safeSrc(src: unknown): string | null {
  if (typeof src !== "string") return null;
  if (src.startsWith("/")) return src;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return base && src.startsWith(`${base}/storage/`) ? src : null; // only our own storage
}

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Deterministic heading ids, shared by the TOC and the renderer. */
function headingIds(doc: TiptapNode): { toc: TocItem[]; ids: WeakMap<TiptapNode, string> } {
  const toc: TocItem[] = []; const ids = new WeakMap<TiptapNode, string>(); const seen = new Map<string, number>();
  const walk = (n: TiptapNode) => {
    if (n.type === "heading") {
      const base = slugify(plain(n)); const c = seen.get(base) ?? 0; seen.set(base, c + 1);
      const id = c ? `${base}-${c + 1}` : base; ids.set(n, id);
      const level = Number(n.attrs?.level);
      if (level === 2 || level === 3) toc.push({ id, text: plain(n), level });
    }
    n.content?.forEach(walk);
  };
  walk(doc);
  return { toc, ids };
}

export function getToc(doc: TiptapNode | null | undefined): TocItem[] { return doc ? headingIds(doc).toc : []; }

function renderMarks(node: TiptapNode, key: string): ReactNode {
  let out: ReactNode = node.text ?? "";
  for (const m of node.marks ?? []) {
    switch (m.type) {
      case "bold": out = <strong key={key}>{out}</strong>; break;
      case "italic": out = <em key={key}>{out}</em>; break;
      case "underline": out = <u key={key}>{out}</u>; break;
      case "strike": out = <s key={key}>{out}</s>; break;
      case "code": out = <code key={key} className="rounded bg-surface px-1.5 py-0.5 text-[0.9em] text-navy">{out}</code>; break;
      case "link": {
        const href = safeHref(m.attrs?.href);
        if (href) out = <a key={key} href={href} rel="noopener noreferrer nofollow" {...(href.startsWith("http") ? { target: "_blank" } : {})} className="font-medium text-brand-blue underline underline-offset-2">{out}</a>;
        break;
      }
    }
  }
  return out;
}

export function RichText({ doc }: { doc: TiptapNode | null | undefined }) {
  if (!doc) return null;
  const { ids } = headingIds(doc);

  const render = (n: TiptapNode, key: string): ReactNode => {
    const kids = () => (n.content ?? []).map((c, i) => render(c, `${key}.${i}`));
    const align = ALIGN[String(n.attrs?.textAlign ?? "")] ?? "";
    switch (n.type) {
      case "text": return <span key={key}>{renderMarks(n, key)}</span>;
      case "paragraph": return <p key={key} className={`my-5 text-lg leading-8 ${align}`}>{kids()}</p>;
      case "heading": {
        const level = Math.min(4, Math.max(1, Number(n.attrs?.level) || 2));
        const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
        const sizes = ["", "text-4xl", "text-3xl", "text-2xl", "text-xl"];
        return <Tag key={key} id={ids.get(n)} className={`mb-3 mt-10 scroll-mt-24 font-bold text-navy ${sizes[level]} ${align}`}>{kids()}</Tag>;
      }
      case "bulletList": return <ul key={key} className="my-5 list-disc space-y-2 pl-6 text-lg marker:text-orange">{kids()}</ul>;
      case "orderedList": return <ol key={key} className="my-5 list-decimal space-y-2 pl-6 text-lg marker:font-semibold marker:text-orange">{kids()}</ol>;
      case "listItem": return <li key={key}>{kids()}</li>;
      case "blockquote": return <blockquote key={key} className="my-6 border-l-4 border-orange bg-surface px-6 py-3 italic text-navy">{kids()}</blockquote>;
      case "codeBlock": return <pre key={key} className="my-6 overflow-x-auto rounded-xl bg-navy-900 p-5 text-sm text-white"><code>{plain(n)}</code></pre>;
      case "horizontalRule": return <hr key={key} className="my-10 border-navy/15" />;
      case "hardBreak": return <br key={key} />;
      case "image": {
        const src = safeSrc(n.attrs?.src); if (!src) return null;
        const caption = typeof n.attrs?.title === "string" ? n.attrs.title : null;
        return (
          <figure key={key} className="my-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface">
              <Image src={src} alt={typeof n.attrs?.alt === "string" ? n.attrs.alt : ""} fill sizes="(min-width:1024px) 720px, 100vw" className="object-cover" />
            </div>
            {caption && <figcaption className="mt-2 text-center text-sm text-muted">{caption}</figcaption>}
          </figure>
        );
      }
      case "callout": { // case-study blocks: challenge / objective / solution / ...
        const v = String(n.attrs?.variant ?? ""); if (!CALLOUT.has(v)) return null;
        return (
          <aside key={key} className="my-8 rounded-2xl border border-navy/10 border-l-4 border-l-orange bg-white p-6 shadow-card">
            <p className="text-label text-orange-600">{v}</p><div>{kids()}</div>
          </aside>
        );
      }
      default: return null; // anything not allowlisted is dropped
    }
  };

  return <div>{(doc.content ?? []).map((c, i) => render(c, String(i)))}</div>;
}
