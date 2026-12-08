import type { TocItem } from "./RichText";

export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-navy/10 bg-surface p-5">
      <p className="text-label text-navy">On this page</p>
      <ol className="mt-3 space-y-2 text-sm">
        {items.map((t) => (
          <li key={t.id} className={t.level === 3 ? "pl-4" : ""}><a href={`#${t.id}`} className="text-muted hover:text-orange-600">{t.text}</a></li>
        ))}
      </ol>
    </nav>
  );
}
