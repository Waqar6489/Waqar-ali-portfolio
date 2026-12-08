import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState, Em, SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceIcon } from "@/components/shared/icons";
import { getServices } from "@/lib/data/public";

export async function ServicesPreview() {
  const services = await getServices();
  return (
    <section aria-labelledby="services-title" className="section-y">
      <Container>
        <SectionHeading id="services-title" eyebrow="How I can help"
          title={<>Digital Solutions Designed Around <Em>Your Goals.</Em></>} />
        {services.length ? (
          <ul data-motion="stagger" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.id} data-motion-item className="group flex flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-orange">
                <ServiceIcon name={s.icon} className="size-9 text-navy transition-colors group-hover:text-orange-600" />
                <h3 className="mt-4 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 flex-1 text-[15px] text-muted">{s.description}</p>
                <Link href={`/services#${s.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-1 font-semibold text-navy">
                  Learn More<span className="sr-only">: {s.title}</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        ) : <div className="mt-12"><EmptyState>Services are being updated.</EmptyState></div>}
        <div className="mt-10 flex justify-center"><ButtonLink href="/contact">Discuss Your Project</ButtonLink></div>
      </Container>
    </section>
  );
}
