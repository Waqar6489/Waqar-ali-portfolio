import { Container } from "@/components/ui/Container";
import { Em, SectionHeading } from "@/components/shared/SectionHeading";
import { getTestimonials } from "@/lib/data/public";
import { TestimonialCarousel } from "./TestimonialCarousel";

export async function Testimonials() {
  const items = await getTestimonials();
  if (items.length === 0) return null; // never show fabricated or empty testimonials
  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <Container>
        <SectionHeading id="testimonials-title" eyebrow="Client experiences"
          title={<>Building Relationships Through <Em>Good Work.</Em></>} />
        <div className="mt-12"><TestimonialCarousel items={items} /></div>
      </Container>
    </section>
  );
}
