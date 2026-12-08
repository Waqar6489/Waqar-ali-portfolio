import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { DetailSections } from "@/components/shared/DetailSections";
import { ImageGallery } from "@/components/shared/ImageGallery";
import { RichText } from "@/components/shared/RichText";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ContactCta } from "@/sections/home/ContactCta";
import { getCaseStudyForProject, getProjectBySlug, getRelatedProjects } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";
import { publicMediaUrl } from "@/lib/utils/media";

export const revalidate = 600;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProjectBySlug((await params).slug);
  if (!p) return { title: "Project not found", robots: { index: false } };
  return buildMetadata({ title: p.seo_title ?? p.title, description: p.seo_description ?? p.short_description,
    path: `/projects/${p.slug}`, image: publicMediaUrl("portfolio-projects", p.cover_image_path) });
}

export default async function ProjectPage({ params }: Props) {
  const p = await getProjectBySlug((await params).slug);
  if (!p) notFound();
  const [related, caseStudy] = await Promise.all([getRelatedProjects(p.category, p.id), getCaseStudyForProject(p.id)]);
  const d = p.details ?? {};
  const cover = publicMediaUrl("portfolio-projects", p.cover_image_path);
  const gallery = [...p.project_gallery].sort((a, b) => a.display_order - b.display_order).flatMap((g) => {
    const src = publicMediaUrl("portfolio-projects", g.image_path); return src ? [{ src, alt: g.alt_text, caption: g.caption }] : [];
  });
  const techs = [...p.project_technologies].sort((a, b) => a.display_order - b.display_order).map((t) => t.name);
  const linkCls = "inline-flex min-h-11 items-center gap-2 font-semibold text-orange-600";

  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: p.title }]} />}
        eyebrow={p.category} title={p.title} description={p.short_description}>
        <div className="mt-6 flex flex-wrap gap-5">
          {p.project_url && <a className={linkCls} href={p.project_url} target="_blank" rel="noopener noreferrer">Visit project <ExternalLink aria-hidden className="size-4" /></a>}
          {p.repository_url && <a className={linkCls} href={p.repository_url} target="_blank" rel="noopener noreferrer">Source code <Github aria-hidden className="size-4" /></a>}
        </div>
      </PageHero>

      <section className="section-y"><Container className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-8">
          {cover && <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-navy"><Image src={cover} alt={p.cover_image_alt ?? `${p.title} cover`} fill priority sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" /></div>}
          {p.full_description && <section aria-labelledby="overview"><h2 id="overview" className="text-2xl font-bold text-navy">Project overview</h2><RichText doc={p.full_description} /></section>}
          <DetailSections sections={[
            { id: "problem", title: "Problem statement", text: d.problem },
            { id: "objectives", title: "Objectives", list: d.objectives },
            { id: "role", title: "My role and responsibilities", text: p.my_role, list: d.responsibilities },
            { id: "features", title: "Key features", list: d.features },
            { id: "process", title: "Development process", text: d.process },
            { id: "impl", title: "Technical implementation", text: d.technical_implementation },
            { id: "gallery", title: "Screenshots", extra: gallery.length ? <ImageGallery items={gallery} /> : null },
            { id: "challenges", title: "Challenges and solutions", pairs: d.challenges },
            { id: "results", title: "Results", text: d.results },
            { id: "lessons", title: "Lessons learned", text: d.lessons },
          ]} />
        </div>
        <aside className="space-y-6 lg:col-span-4" aria-label="Project information">
          <div className="rounded-2xl border border-navy/10 bg-surface p-6">
            <h2 className="text-label text-navy">Project information</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-muted">Category</dt><dd className="font-medium text-navy">{p.category}</dd></div>
              {p.my_role && <div><dt className="text-muted">My role</dt><dd className="font-medium text-navy">{p.my_role}</dd></div>}
            </dl>
          </div>
          {techs.length > 0 && (
            <div className="rounded-2xl border border-navy/10 p-6"><h2 className="text-label text-navy">Technologies used</h2>
              <ul className="mt-4 flex flex-wrap gap-2">{techs.map((t) => <li key={t} className="rounded-full bg-surface px-3 py-1 text-sm font-medium text-navy">{t}</li>)}</ul></div>
          )}
          {caseStudy && (
            <div className="rounded-2xl bg-navy p-6 text-white"><h2 className="text-label text-gold">Related case study</h2>
              <p className="mt-3 font-bold">{caseStudy.title}</p>
              <Link href={`/case-studies/${caseStudy.slug}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-gold">Read the case study →</Link></div>
          )}
        </aside>
      </Container></section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="section-y bg-surface"><Container>
          <h2 id="related" className="text-section text-navy">Related projects</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">{related.map((r) => <li key={r.id} className="flex"><div className="flex w-full"><ProjectCard project={r} /></div></li>)}</ul>
        </Container></section>
      )}
      <ContactCta />
    </>
  );
}
