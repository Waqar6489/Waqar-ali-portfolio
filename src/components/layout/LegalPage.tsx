import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: title }]} />} title={title} description={`Last updated: ${updated}`} />
      <section className="section-y"><Container className="max-w-3xl space-y-8 text-lg leading-8 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:font-medium [&_a]:text-brand-blue [&_a]:underline">
        {children}
      </Container></section>
    </>
  );
}
