import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState, Em } from "@/components/shared/SectionHeading";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { ContactCta } from "@/sections/home/ContactCta";
import { getAllCaseStudies } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 600;
export const metadata = buildMetadata({ title: "Case Studies", path: "/case-studies",
  description: "How I approach business problems, technical decisions and practical implementation." });

export default async function CaseStudiesPage() {
  const studies = await getAllCaseStudies();
  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Case Studies" }]} />} eyebrow="Case studies"
        title={<>Real challenges. <Em>Thoughtful solutions.</Em></>}
        description="Explore how I approach business problems, technical decisions and practical implementation." />
      <section className="section-y"><Container className="space-y-8">
        {studies.length ? studies.map((s, i) => <CaseStudyCard key={s.id} study={s} flip={i % 2 === 1} />)
          : <EmptyState>Detailed case studies are being prepared.</EmptyState>}
      </Container></section>
      <ContactCta />
    </>
  );
}
