"use client";

import { Container } from "@/components/ui/Container";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="section-y flex min-h-[55vh] flex-col items-start justify-center">
      <p className="text-label text-orange-600">Something went wrong</p>
      <h1 className="text-section mt-3 text-navy">We hit an unexpected problem.</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-muted">Please try again. If it keeps happening, contact me and I will look into it.</p>
      <button type="button" onClick={reset} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-orange px-6 font-semibold text-navy-900 hover:bg-gold">Try again</button>
    </Container>
  );
}
