import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageHero({ eyebrow, title, description, children, breadcrumbs }: {
  eyebrow?: string; title: ReactNode; description?: string; children?: ReactNode; breadcrumbs?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-brand-gradient" />
      <Container className="py-14 md:py-20">
        {breadcrumbs && <div className="mb-6">{breadcrumbs}</div>}
        {eyebrow && <p className="text-label text-orange-600">{eyebrow}</p>}
        <h1 className="text-hero mt-3 max-w-4xl text-navy" style={{ fontSize: "clamp(2.25rem, 1.5rem + 3vw, 3.75rem)" }}>{title}</h1>
        {description && <p className="mt-5 max-w-[62ch] text-lg text-muted">{description}</p>}
        {children}
      </Container>
    </section>
  );
}
