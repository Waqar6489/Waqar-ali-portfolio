"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/types/content";

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    const last = items.length - 1;
    const next = e.key === "ArrowDown" ? (idx + 1) % items.length
      : e.key === "ArrowUp" ? (idx - 1 + items.length) % items.length
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next !== null) { e.preventDefault(); refs.current[next]?.focus(); }
  };

  return (
    <div className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
      {items.map((f, idx) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id}>
            <h3>
              <button ref={(el) => { refs.current[idx] = el; }} type="button" onKeyDown={(e) => onKey(e, idx)}
                aria-expanded={isOpen} aria-controls={`faq-${f.id}`} id={`faq-btn-${f.id}`}
                onClick={() => setOpen(isOpen ? null : f.id)}
                className="flex min-h-16 w-full items-center justify-between gap-4 px-6 py-4 text-left text-lg font-semibold text-navy">
                {f.question}
                <Plus aria-hidden className={`size-5 shrink-0 text-orange-600 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
              </button>
            </h3>
            {/* grid-rows transition = smooth height animation without measuring the DOM */}
            <div id={`faq-${f.id}`} role="region" aria-labelledby={`faq-btn-${f.id}`}
                 className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-6 pb-6 text-muted">{f.answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
