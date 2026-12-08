import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { Project } from "@/types/content";
import { publicMediaUrl } from "@/lib/utils/media";

export function ProjectCard({ project }: { project: Project }) {
  const cover = publicMediaUrl("portfolio-projects", project.cover_image_path);
  const tags = [...project.project_technologies].sort((a, b) => a.display_order - b.display_order);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-orange">
      <div data-motion="mask" className="relative aspect-[16/10] overflow-hidden bg-navy">
        {cover ? (
          <Image src={cover} alt={project.cover_image_alt ?? `${project.title} cover`} fill sizes="(min-width:1024px) 50vw, 100vw"
                 className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy to-brand-blue">
            <Code2 aria-hidden className="size-12 text-white/40" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-label text-orange-600">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold text-navy">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>
        </h3>
        <p className="mt-2 text-muted">{project.short_description}</p>
        {tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {tags.map((t) => <li key={t.name} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-navy">{t.name}</li>)}
          </ul>
        )}
        <span className="mt-6 inline-flex items-center gap-1 font-semibold text-navy">
          View Project <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
