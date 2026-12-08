import type { ReactNode } from "react";

export type DetailSection = {
  id: string; title: string; text?: string | null; list?: string[] | null;
  pairs?: { challenge: string; solution: string }[] | null; extra?: ReactNode;
};

const has = (s: DetailSection) => Boolean(s.text || s.list?.length || s.pairs?.length || s.extra);

/** Renders only sections that have real content: nothing is padded with filler. */
export function DetailSections({ sections }: { sections: DetailSection[] }) {
  return (
    <div className="space-y-14">
      {sections.filter(has).map((s) => (
        <section key={s.id} aria-labelledby={`sec-${s.id}`}>
          <h2 id={`sec-${s.id}`} className="text-2xl font-bold text-navy">{s.title}</h2>
          {s.text && <p className="mt-4 max-w-[68ch] whitespace-pre-line text-lg text-ink/90">{s.text}</p>}
          {s.list && s.list.length > 0 && (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg marker:text-orange">
              {s.list.map((li) => <li key={li}>{li}</li>)}
            </ul>
          )}
          {s.pairs && s.pairs.length > 0 && (
            <ul className="mt-5 space-y-4">
              {s.pairs.map((p) => (
                <li key={p.challenge} className="grid gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:grid-cols-2">
                  <div className="border-l-2 border-orange pl-4"><p className="text-label text-muted">Challenge</p><p className="mt-1">{p.challenge}</p></div>
                  <div className="border-l-2 border-brand-blue pl-4"><p className="text-label text-muted">Solution</p><p className="mt-1">{p.solution}</p></div>
                </li>
              ))}
            </ul>
          )}
          {s.extra && <div className="mt-5">{s.extra}</div>}
        </section>
      ))}
    </div>
  );
}
