import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { AreaField, CheckField, FileField, FormShell, PageHeader, SelectField, STATUS_OPTIONS, TextField } from "@/components/admin/fields";
import { docToPlain } from "@/lib/admin/tiptap";
import type { ProjectDetails } from "@/types/content";
import { saveProject } from "../actions";

const CATEGORIES = ["Full-Stack Development", "Frontend Development", "Backend Development", "WordPress", "E-commerce", "AI Applications"];

export default async function ProjectForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params; const { error } = await searchParams;
  type P = { id?: string; title?: string; slug?: string; short_description?: string; category?: string; status?: string; project_url?: string | null; repository_url?: string | null; my_role?: string | null; featured?: boolean; display_order?: number; seo_title?: string | null; seo_description?: string | null; cover_image_alt?: string | null; full_description?: Parameters<typeof docToPlain>[0]; details?: ProjectDetails; project_technologies?: { name: string; display_order: number }[]; project_gallery?: { id: string; alt_text: string }[] };
  let p: P = {};
  if (id !== "new") {
    if (!z.string().uuid().safeParse(id).success) notFound();
    const { data } = await supabase.from("projects").select("*,project_technologies(name,display_order),project_gallery(id,alt_text,display_order)").eq("id", id).maybeSingle();
    if (!data) notFound(); p = data;
  }
  const d = p.details ?? {};
  const techs = [...(p.project_technologies ?? [])].sort((a, b) => a.display_order - b.display_order).map((t) => t.name).join(", ");
  return (
    <div className="space-y-6">
      <PageHeader title={id === "new" ? "New project" : "Edit project"} />
      <p className="max-w-3xl text-sm text-muted">Only add verified facts. Leave Results empty unless you can prove the outcome. Link a case study from the case study form.</p>
      <FormShell action={saveProject} error={error} back="/projects">
        {p.id && <input type="hidden" name="id" value={p.id} />}
        <TextField label="Title" name="title" required defaultValue={p.title} />
        <TextField label="Slug" name="slug" defaultValue={p.slug} hint="Leave blank to generate from the title." />
        <AreaField label="Short description" name="short_description" required rows={3} defaultValue={p.short_description} />
        <SelectField label="Category" name="category" defaultValue={p.category ?? CATEGORIES[0]} options={CATEGORIES.map((c): [string, string] => [c, c])} />
        <TextField label="Technologies" name="technologies" hint="Comma separated" defaultValue={techs} />
        <TextField label="Project URL" name="project_url" type="url" defaultValue={p.project_url} />
        <TextField label="Repository URL" name="repository_url" type="url" defaultValue={p.repository_url} />
        <TextField label="My role" name="my_role" defaultValue={p.my_role} hint="Your real contribution, stated accurately." />
        <FileField label="Cover image" name="cover" accept="image/jpeg,image/png,image/webp" hint="JPG, PNG or WebP, max 5 MB." />
        <TextField label="Cover image alt text" name="cover_image_alt" defaultValue={p.cover_image_alt} />
        <AreaField label="Overview" name="full_description" rows={6} hint="Plain text; separate paragraphs with a blank line. (The formatting editor arrives in the next step.)" defaultValue={docToPlain(p.full_description)} />
        <AreaField label="Problem statement" name="problem" rows={3} defaultValue={d.problem} />
        <AreaField label="Objectives" name="objectives" rows={3} hint="One per line" defaultValue={d.objectives?.join("\n")} />
        <AreaField label="Responsibilities" name="responsibilities" rows={3} hint="One per line" defaultValue={d.responsibilities?.join("\n")} />
        <AreaField label="Key features" name="features" rows={4} hint="One per line" defaultValue={d.features?.join("\n")} />
        <AreaField label="Development process" name="process" rows={3} defaultValue={d.process} />
        <AreaField label="Technical implementation" name="technical_implementation" rows={3} defaultValue={d.technical_implementation} />
        <AreaField label="Challenges and solutions" name="challenges" rows={4} hint="One per line: challenge || solution" defaultValue={d.challenges?.map((c) => `${c.challenge} || ${c.solution}`).join("\n")} />
        <AreaField label="Results (verified only)" name="results" rows={3} defaultValue={d.results} />
        <AreaField label="Lessons learned" name="lessons" rows={3} defaultValue={d.lessons} />
        <fieldset className="space-y-4 rounded-xl border border-navy/15 p-4"><legend className="px-2 font-medium text-navy">Screenshots gallery</legend>
          {p.project_gallery?.map((g) => (
            <label key={g.id} className="flex min-h-11 items-center gap-3 font-medium text-navy">
              <input type="checkbox" name="remove_gallery" value={g.id} className="size-5 accent-orange" />Remove: {g.alt_text}
            </label>
          ))}
          <FileField label="Add images" name="gallery_files" accept="image/jpeg,image/png,image/webp" multiple hint="Max 5 MB each." />
          <AreaField label="Alt text for new images" name="gallery_alts" rows={3} hint="One line per new image, in the same order as the files." />
        </fieldset>
        <CheckField label="Featured on homepage" name="featured" defaultChecked={p.featured} />
        <TextField label="Display order" name="display_order" type="number" defaultValue={p.display_order ?? 0} />
        <TextField label="SEO title" name="seo_title" defaultValue={p.seo_title} />
        <AreaField label="SEO description" name="seo_description" rows={2} defaultValue={p.seo_description} />
        <SelectField label="Status" name="status" defaultValue={p.status ?? "draft"} options={STATUS_OPTIONS} />
      </FormShell>
    </div>
  );
}
