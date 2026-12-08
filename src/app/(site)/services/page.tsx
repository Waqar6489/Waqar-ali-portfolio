import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState, Em } from "@/components/shared/SectionHeading";
import { ServiceIcon } from "@/components/shared/icons";
import { ProcessTimeline } from "@/sections/home/ProcessTimeline";
import { FaqSection } from "@/sections/home/FaqSection";
import { ContactCta } from "@/sections/home/ContactCta";
import { getServicesFull } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 600;
export const metadata = buildMetadata({ title: "Services", path: "/services",
  description: "Landing pages, websites, web applications, WordPress and WooCommerce, MVPs, blogs, maintenance and technical SEO." });

export default async function ServicesPage() {
  const services = await getServicesFull();
  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Services" }]} />} eyebrow="Services"
        title={<>Digital solutions designed around <Em>your goals.</Em></>}
        description="Honest scope, clear communication and practical results: no guarantees I cannot keep.">
        <div className="mt-8"><ButtonLink href="/contact#form">Discuss Your Project</ButtonLink></div>
      </PageHero>

      <section className="section-y">
        <Container className="space-y-6">
          {services.length === 0 && <EmptyState>Services are being updated.</EmptyState>}
          {services.map((s) => {
            const features = [...s.service_features].sort((a, b) => a.display_order - b.display_order);
            return (
              <article key={s.id} id={s.slug} aria-labelledby={`svc-${s.slug}`} className="scroll-mt-24 rounded-3xl border border-navy/10 bg-white p-6 shadow-card sm:p-10">
                <div className="flex items-center gap-4"><ServiceIcon name={s.icon} className="size-10 text-orange-600" />
                  <h2 id={`svc-${s.slug}`} className="text-2xl font-bold text-navy sm:text-3xl">{s.title}</h2></div>
                <p className="mt-4 max-w-[70ch] text-lg text-ink/90">{s.description}</p>
                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                  {s.details.problem && <div className="border-l-2 border-orange pl-4"><h3 className="text-label text-muted">The business problem</h3><p className="mt-2">{s.details.problem}</p></div>}
                  {s.details.solution && <div className="border-l-2 border-brand-blue pl-4"><h3 className="text-label text-muted">The solution</h3><p className="mt-2">{s.details.solution}</p></div>}
                </div>
                {features.length > 0 && (
                  <div className="mt-8"><h3 className="text-label text-muted">What&apos;s included</h3>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">{features.map((f) => <li key={f.text} className="flex gap-2"><CheckCircle2 aria-hidden className="mt-1 size-5 shrink-0 text-orange-600" />{f.text}</li>)}</ul></div>
                )}
                {s.details.technologies && s.details.technologies.length > 0 && (
                  <div className="mt-8"><h3 className="text-label text-muted">Suitable technologies</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">{s.details.technologies.map((t) => <li key={t} className="rounded-full bg-surface px-3 py-1 text-sm font-medium text-navy">{t}</li>)}</ul></div>
                )}
                <p className="mt-8"><Link href="/contact#form" className="font-semibold text-orange-600">Ask about {s.title.toLowerCase()} →</Link></p>
              </article>
            );
          })}
        </Container>
      </section>

      <ProcessTimeline />
      <FaqSection />
      <ContactCta />
    </>
  );
}
