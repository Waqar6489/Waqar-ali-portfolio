"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Project } from "@/types/content";
import { ProjectCard } from "@/components/cards/ProjectCard";

/** Client-side search and category filter over the published list (small dataset, instant feedback). */
export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return projects.filter((p) => (cat === "All" || p.category === cat) &&
      (!needle || [p.title, p.short_description, ...p.project_technologies.map((t) => t.name)].join(" ").toLowerCase().includes(needle)));
  }, [projects, q, cat]);

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="project-search" className="sr-only">Search projects</label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input id="project-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects or technologies"
            className="min-h-12 w-full rounded-full border border-navy/60 bg-white pl-12 pr-4" />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${cat === c ? "border-navy bg-navy text-white" : "border-navy/60 text-navy hover:border-navy"}`}>{c}</button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-muted">{shown.length} project{shown.length === 1 ? "" : "s"}</p>
      {shown.length ? (
        <ul className="mt-4 grid gap-6 md:grid-cols-2">{shown.map((p) => <li key={p.id} className="flex"><div className="flex w-full"><ProjectCard project={p} /></div></li>)}</ul>
      ) : <p className="mt-8 rounded-2xl border border-dashed border-navy/20 p-8 text-center text-muted">No projects match your search.</p>}
    </div>
  );
}
