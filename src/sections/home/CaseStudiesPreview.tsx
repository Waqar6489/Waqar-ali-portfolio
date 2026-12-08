import { Container } from "@/components/ui/Container";
import { EmptyState, Em, SectionHeading } from "@/components/shared/SectionHeading";
import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { getLatestCaseStudies } from "@/lib/data/public";

export async function CaseStudiesPreview() {
  const studies = await getLatestCaseStudies(2);
  return (
    <section aria-labelledby="case-studies-title" className="section-y bg-surface">
      <Container>
        <SectionHeading id="case-studies-title" eyebrow="Behind the work"
          title={<>Real Challenges. <Em>Thoughtful Solutions.</Em></>}
          description="Explore how I approach business problems, technical decisions and practical implementation."
          action={{ href: "/case-studies", label: "All Case Studies" }} />
        <div className="mt-12 space-y-8">
          {studies.length
            ? studies.map((s, i) => <CaseStudyCard key={s.id} study={s} flip={i % 2 === 1} />)
            : <EmptyState>Detailed case studies are being prepared.</EmptyState>}
        </div>
      </Container>
    </section>
  );
}
