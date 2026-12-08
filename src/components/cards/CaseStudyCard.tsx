import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { CaseStudy } from "@/types/content";
import { publicMediaUrl } from "@/lib/utils/media";

/** Story layout (cover + challenge -> solution), deliberately different from ProjectCard. */
export function CaseStudyCard({ study, flip = false }: { study: CaseStudy; flip?: boolean }) {
  const cover = publicMediaUrl("case-study-images", study.cover_image_path);
  return (
    <article className="group relative grid overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card lg:grid-cols-12">
      <div data-motion="mask" className={`relative min-h-60 bg-navy lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
        {cover ? (
          <Image src={cover} alt={study.cover_image_alt ?? `${study.title} case study cover`} fill
                 sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center"><FileText aria-hidden className="size-12 text-white/40" /></div>
        )}
      </div>
      <div data-motion="reveal" data-delay="0.25" className="p-6 sm:p-10 lg:col-span-7">
        {study.industry && <p className="text-label text-orange-600">{study.industry}</p>}
        <h3 className="mt-2 text-2xl font-bold text-navy">
          <Link href={`/case-studies/${study.slug}`} className="after:absolute after:inset-0">{study.title}</Link>
        </h3>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {study.challenge && (<div className="border-l-2 border-orange pl-4"><dt className="text-label text-muted">The challenge</dt><dd className="mt-1 line-clamp-4">{study.challenge}</dd></div>)}
          {study.solution && (<div className="border-l-2 border-brand-blue pl-4"><dt className="text-label text-muted">The solution</dt><dd className="mt-1 line-clamp-4">{study.solution}</dd></div>)}
        </dl>
        {study.technologies.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {study.technologies.map((t) => <li key={t} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-navy">{t}</li>)}
          </ul>
        )}
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-navy">
          Read Case Study <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
