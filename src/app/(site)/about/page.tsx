import { GraduationCap, Briefcase } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState, Em, SectionHeading } from "@/components/shared/SectionHeading";
import { CertificateGallery } from "@/components/shared/CertificateGallery";
import { TechnicalExpertise } from "@/sections/home/TechnicalExpertise";
import { ProcessTimeline } from "@/sections/home/ProcessTimeline";
import { ContactCta } from "@/sections/home/ContactCta";
import { education, background, philosophy, interests } from "@/config/about";
import { getCertificates } from "@/lib/data/public";
import { AboutPreview } from "@/sections/home/AboutPreview";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 600;
export const metadata = buildMetadata({ title: "About", path: "/about",
  description: "Software Engineering graduate focused on functional, user-friendly and business-oriented digital solutions." });

export default async function AboutPage() {
  const certs = await getCertificates();
  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "About" }]} />} eyebrow="About me"
        title={<>Software engineer, problem-solver, <Em>lifelong learner.</Em></>}
        description="I build functional, user-friendly and business-oriented digital solutions." />

      <section aria-labelledby="intro-title" className="section-y">
        <AboutPreview />
      </section>

      <section aria-labelledby="edu-title" className="section-y bg-surface">
        <Container>
          <SectionHeading id="edu-title" eyebrow="Education" title="Software Engineering foundation." />
          <div className="mt-10 flex items-start gap-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
            <GraduationCap aria-hidden className="size-10 shrink-0 text-navy" />
            <div>
              <h3 className="text-xl font-bold text-navy">{education.degree}</h3>
              <p className="text-muted">{education.school} · {education.years}</p>
            </div>
          </div>
        </Container>
      </section>

      <TechnicalExpertise />
      <ProcessTimeline />

      {/* <section aria-labelledby="work-title" className="section-y">
        <Container>
          <SectionHeading id="work-title" eyebrow="Work & internship background" title="Where I have applied my skills."
            description="Internship experience and project work are listed separately and labelled honestly." />
          <ol className="mt-10 space-y-4">
            {background.map((b) => (
              <li key={b.title} className="flex gap-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                <Briefcase aria-hidden className="mt-1 size-6 shrink-0 text-orange-600" />
                <div><p className="text-label text-muted">{b.type}</p><h3 className="text-lg font-bold text-navy">{b.title}</h3><p className="mt-1 text-muted">{b.note}</p></div>
              </li>
            ))}
          </ol>
        </Container>
      </section> */}

      <section aria-labelledby="phil-title" className="section-y bg-surface">
        <Container>
          <SectionHeading id="phil-title" eyebrow="Development philosophy" title={<>How I <Em>approach</Em> the work.</>} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {philosophy.map((p) => (
              <li key={p.title} className="rounded-2xl border-l-4 border-orange bg-white p-6 shadow-card"><h3 className="font-bold text-navy">{p.title}</h3><p className="mt-2 text-muted">{p.text}</p></li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="certificates" aria-labelledby="cert-title-about" className="section-y scroll-mt-20 bg-surface">
        <Container>
          <SectionHeading id="cert-title-about" eyebrow="Certificates & achievements" title={<>Learning Today. <Em>Building Better Tomorrow.</Em></>} />
          <div className="mt-10">{certs.length ? <CertificateGallery items={certs} /> : <EmptyState>Certificates will appear here once published.</EmptyState>}</div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
