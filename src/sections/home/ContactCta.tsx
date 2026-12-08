import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Em } from "@/components/shared/SectionHeading";

export function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <div aria-hidden data-motion="drift" className="absolute -right-24 -top-24 size-80 rotate-12 rounded-[3rem] border border-white/10" />
      <div aria-hidden data-motion="drift" className="absolute -bottom-32 right-24 size-72 -rotate-6 rounded-[3rem] border border-orange/30" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
      <Container className="relative max-w-4xl">
        <p data-motion="reveal" className="text-label text-gold">Let&apos;s connect</p>
        <h2 id="cta-title" data-motion="reveal" data-delay="0.05" className="text-section mt-3">
          Have an Idea? Let&apos;s Build Something <Em onDark>Great Together.</Em>
        </h2>
        <p data-motion="reveal" data-delay="0.1" className="mt-5 max-w-[60ch] text-lg text-white/80">
          Whether you are planning a new website, developing a web application or looking for a reliable
          development partner, let&apos;s discuss your requirements.
        </p>
        <div data-motion="reveal" data-delay="0.15" className="mt-8"><ButtonLink href="/contact#form">Start a Conversation</ButtonLink></div>
      </Container>
    </section>
  );
}
