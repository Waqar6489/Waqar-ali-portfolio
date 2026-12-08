import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main"
        className="relative isolate flex min-h-[72vh] items-center overflow-hidden bg-white"
      >
        {/* Background 404 Illustration Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <Image
            src="/assets/images/404-not-found-page.webp"
            alt="404 not found page"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-30 sm:opacity-55 lg:object-contain lg:object-right lg:opacity-95"
          />
          {/* Soft left-to-right white gradient so heading & buttons stay crisp */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10 lg:via-white/75 lg:to-transparent" />
        </div>

        {/* Foreground Content */}
        <Container className="section-y relative z-10 w-full">
          <div className="flex max-w-xl flex-col items-start text-left">
            <p className="text-label text-orange-600">Error 404</p>
            <h1 className="text-section mt-3 text-navy">
              This page could not be found.
            </h1>
            <p className="mt-4 max-w-[52ch] text-lg text-muted">
              The page may have moved, or it may not be published. Let&apos;s get
              you back on track.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/">Back to Home</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact
              </ButtonLink>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
