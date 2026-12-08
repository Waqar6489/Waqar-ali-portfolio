import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Container className="section-y flex min-h-[55vh] flex-col items-start justify-center">
          <p className="text-label text-orange-600">Error 404</p>
          <h1 className="text-section mt-3 text-navy">This page could not be found.</h1>
          <p className="mt-4 max-w-[52ch] text-lg text-muted">The page may have moved, or it may not be published.</p>
          <div className="mt-8 flex gap-4"><ButtonLink href="/">Back to Home</ButtonLink><ButtonLink href="/contact" variant="secondary">Contact</ButtonLink></div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
