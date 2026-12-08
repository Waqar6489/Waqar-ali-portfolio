import clsx from "clsx";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Emphasised words: darker orange on light surfaces (AA for large text), brand orange on navy. */
export function Em({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <span className={onDark ? "text-orange" : "text-orange-600"}>{children}</span>;
}

export function SectionHeading({ id, eyebrow, title, description, onDark = false, action }: {
  id: string; eyebrow?: string; title: ReactNode; description?: string; onDark?: boolean;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl" data-motion="stagger">
        {eyebrow && <p data-motion-item className={clsx("text-label", onDark ? "text-gold" : "text-orange-600")}>{eyebrow}</p>}
        <h2 id={id} data-motion-item className={clsx("text-section mt-3", onDark ? "text-white" : "text-navy")}>{title}</h2>
        {description && <p data-motion-item className={clsx("mt-4 max-w-[62ch] text-lg", onDark ? "text-white/80" : "text-muted")}>{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className={clsx("group inline-flex min-h-12 shrink-0 items-center gap-2 font-semibold",
          onDark ? "text-gold" : "text-orange-600")}>
          {action.label}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-navy/20 bg-white p-8 text-center text-muted">{children}</p>;
}
