import { Laptop, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Em } from "@/components/shared/SectionHeading";

const points = ["Problem-solving mindset", "Practical, maintainable solutions", "Continuous learning"];

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="section-y">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        {/* Decorative panel: replace with a real workspace photo when available */}
        <div aria-hidden className="relative">
          <div className="absolute -left-4 -top-4 size-40 rounded-3xl bg-orange/90" />
          <div data-motion="mask" className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-brand-blue">
            <Laptop className="size-24 text-white/30" />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-gradient" />
          </div>
        </div>
        <div>
          <p data-motion="reveal" className="text-label text-orange-600">Get to know me</p>
          <h2 id="about-title" data-motion="reveal" data-delay="0.05" className="text-section mt-3 text-navy">
            Turning Ideas Into Meaningful <Em>Digital Solutions.</Em>
          </h2>
          <p data-motion="reveal" data-delay="0.1" className="mt-5 max-w-[60ch] text-lg text-muted">
            I&apos;m a Software Engineering graduate focused on building functional, user-friendly and
            business-oriented digital solutions. I enjoy solving technical problems, developing web
            applications and transforming business requirements into practical software.
          </p>
          <ul data-motion="reveal" data-delay="0.15" className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium text-navy">
                <CheckCircle2 aria-hidden className="size-5 text-orange-600" /> {p}
              </li>
            ))}
          </ul>
          <div data-motion="reveal" data-delay="0.2" className="mt-8"><ButtonLink href="/about" variant="secondary">More About Me</ButtonLink></div>
        </div>
      </Container>
    </section>
  );
}
