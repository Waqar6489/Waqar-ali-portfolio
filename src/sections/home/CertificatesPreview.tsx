import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EmptyState, Em, SectionHeading } from "@/components/shared/SectionHeading";
import { getCertificates } from "@/lib/data/public";
import { formatDate } from "@/lib/utils/media";

export async function CertificatesPreview() {
  const certs = (await getCertificates()).slice(0, 6);
  return (
    <section aria-labelledby="certs-title" className="section-y bg-surface">
      <Container>
        <SectionHeading id="certs-title" eyebrow="Continuous growth"
          title={<>Learning Today. <Em>Building Better Tomorrow.</Em></>}
          action={{ href: "/about#certificates", label: "View All Certificates" }} />
        <div className="mt-12">
          {certs.length ? (
            <ul data-motion="stagger" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((c) => (
                <li key={c.id} data-motion-item className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card">
                  <div className="relative aspect-[4/3] bg-surface">
                    {c.signedUrl ? (
                      <Image src={c.signedUrl} alt={`Certificate: ${c.title}, ${c.issuer}`} fill unoptimized
                             sizes="(min-width:1024px) 30vw, 100vw" className="object-contain" />
                    ) : (
                      <div className="flex h-full items-center justify-center"><Award aria-hidden className="size-12 text-navy/30" /></div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-navy">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted">{c.issuer}{c.issue_date ? ` · ${formatDate(c.issue_date)}` : ""}</p>
                    {c.verification_url && (
                      <a href={c.verification_url} target="_blank" rel="noopener noreferrer"
                         className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-orange-600">
                        Verify credential <ExternalLink aria-hidden className="size-3.5" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : <EmptyState>Certificates will appear here once published.</EmptyState>}
        </div>
      </Container>
    </section>
  );
}
