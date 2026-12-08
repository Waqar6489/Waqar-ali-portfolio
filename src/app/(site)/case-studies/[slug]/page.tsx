import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { DetailSections } from "@/components/shared/DetailSections";
import { ImageGallery } from "@/components/shared/ImageGallery";
import { RichText } from "@/components/shared/RichText";
import { ContactCta } from "@/sections/home/ContactCta";
import { getCaseStudyBySlug, getProjectSummary } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";
import { publicMediaUrl } from "@/lib/utils/media";

export const revalidate = 600;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCaseStudyBySlug((await params).slug);
  if (!c) return { title: "Case study not found", robots: { index: false } };
  return buildMetadata({ title: c.seo_title ?? c.title, description: c.seo_description ?? c.introduction,
    path: `/case-studies/${c.slug}`, image: publicMediaUrl("case-study-images", c.cover_image_path) });
}

export default async function CaseStudyPage({ params }: Props) {
  const c = await getCaseStudyBySlug((await params).slug);
  if (!c) notFound();
  const project = c.project_id ? await getProjectSummary(c.project_id) : null;
  const d = c.details ?? {};
  const cover = publicMediaUrl("case-study-images", c.cover_image_path);
  const gallery = (c.gallery ?? []).flatMap((g) => { const src = publicMediaUrl("case-study-images", g.path); return src ? [{ src, alt: g.alt, caption: g.caption }] : []; });

  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Case Studies", href: "/case-studies" }, { label: c.title }]} />}
        eyebrow={c.industry ?? "Case study"} title={c.title} description={c.introduction} />
      <section className="section-y"><Container className="max-w-4xl space-y-14">
        {cover && <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-navy"><Image src={cover} alt={c.cover_image_alt ?? `${c.title} cover`} fill priority sizes="(min-width:1024px) 896px, 100vw" className="object-cover" /></div>}
        {c.technologies.length > 0 && <ul aria-label="Technologies" className="flex flex-wrap gap-2">{c.technologies.map((t) => <li key={t} className="rounded-full bg-surface px-3 py-1 text-sm font-medium text-navy">{t}</li>)}</ul>}
        <DetailSections sections={[
          { id: "background", title: "Project background", text: d.background },
          { id: "context", title: "Business context", text: d.business_context },
          { id: "challenge", title: "The challenge", text: c.challenge },
          { id: "goals", title: "Goals and requirements", text: c.objective, list: d.goals },
          { id: "research", title: "Research and planning", text: d.research_planning },
          { id: "role", title: "My role", text: d.role },
          { id: "approach", title: "Technical approach", text: d.technical_approach ?? c.solution },
          { id: "architecture", title: "Architecture and implementation", text: d.architecture },
          { id: "decisions", title: "Key decisions", list: d.key_decisions },
          { id: "story", title: "The full story", extra: c.content ? <RichText doc={c.content} /> : null },
          { id: "cs", title: "Challenges and solutions", pairs: d.challenges_solutions },
          { id: "visuals", title: "Screenshots and visuals", extra: gallery.length ? <ImageGallery items={gallery} /> : null },
          { id: "outcomes", title: "Outcomes and results", text: d.outcomes ?? c.outcome },
          { id: "lessons", title: "Lessons learned", text: d.lessons },
        ]} />
        {project && <p className="rounded-2xl bg-surface p-6">Related project: <Link className="font-semibold text-orange-600" href={`/projects/${project.slug}`}>{project.title} →</Link></p>}
      </Container></section>
      <ContactCta />
    </>
  );
}
