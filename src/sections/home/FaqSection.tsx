import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getGlobalFaqs } from "@/lib/data/public";
import { FaqAccordion } from "./FaqAccordion";

export async function FaqSection() {
  const faqs = await getGlobalFaqs();
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-title" className="section-y bg-surface">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently Asked Questions."
            description="Answers to common questions about my development services, technologies and working process." />
        </div>
        <div className="lg:col-span-8"><FaqAccordion items={faqs} /></div>
      </Container>
    </section>
  );
}
