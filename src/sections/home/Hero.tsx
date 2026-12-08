import Image from "next/image";
import { Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Em } from "@/components/shared/SectionHeading";
import { SplitWords } from "@/components/shared/SplitWords";

export function Hero({ available }: { available: boolean }) {
  return (
    <section aria-labelledby="hero-title" data-hero-root className="relative overflow-hidden bg-surface">
      <Container className="grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24">
        <div>
          <p data-hero="eyebrow" className="text-label text-navy">Software Engineer &amp; Full-Stack Web Developer</p>
          <h1 id="hero-title" className="text-hero mt-5 text-navy">
            <SplitWords text="Building Digital Solutions for a" /> <Em><SplitWords text="Smarter Tomorrow." /></Em>
          </h1>
          <p data-hero="text" className="mt-6 max-w-[52ch] text-lg text-muted">
            I&apos;m Waqar Ali, a software engineer focused on creating modern websites, web applications
            and practical digital solutions that help businesses move forward.
          </p>
          <div data-hero="cta" className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/projects">Explore My Work</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Let&apos;s Work Together</ButtonLink>
          </div>
          {available && (
            <p data-hero="cta" className="mt-6 flex items-center gap-2 text-sm font-medium text-navy">
              <span aria-hidden className="size-2.5 rounded-full bg-emerald-500" /> Available for opportunities
            </p>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden data-hero="accent" className="absolute -right-3 top-6 h-[88%] w-[88%] rotate-3 rounded-[2.5rem] bg-navy" />
          <div aria-hidden data-hero="accent" className="absolute -left-3 bottom-4 h-[70%] w-[70%] -rotate-3 rounded-[2.5rem] border-2 border-orange" />
          <div aria-hidden className="absolute -top-2 right-10 h-1 w-24 rounded bg-brand-gradient" />
          {/* Real portrait supplied by the owner. A transparent PNG cut-out would blend into the navy shape better. */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-card">
            <Image data-hero="image" src="/assets/images/WaqarAli.webp" alt="Waqar Ali Software Engineer" fill priority
                   sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top" />
          </div>
          <div data-hero="card" className="absolute -bottom-5 left-2 flex items-center gap-3 rounded-2xl bg-white/90 px-5 py-4 shadow-card backdrop-blur sm:-left-6">
            <Code2 aria-hidden className="size-7 text-orange-600" />
            <div>
              <p className="font-bold text-navy">Waqar Ali</p>
              <p className="text-sm text-muted">Software Engineer</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
