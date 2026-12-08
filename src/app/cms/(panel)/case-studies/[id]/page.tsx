import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { RichEditor } from "@/components/editor/RichEditor";
import { AreaField, FileField, FormShell, PageHeader, SelectField, STATUS_OPTIONS, TextField } from "@/components/admin/fields";
import type { CaseStudyDetails } from "@/types/content";
import { saveCaseStudy } from "../actions";

export default async function CaseStudyForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params; const { error } = await searchParams;
  type C = { id?: string; title?: string; slug?: string; introduction?: string; industry?: string | null; category?: string | null; challenge?: string | null; objective?: string | null; solution?: string | null; outcome?: string | null; technologies?: string[]; project_id?: string | null; content?: unknown; details?: CaseStudyDetails; status?: string; display_order?: number; cover_image_alt?: string | null; seo_title?: string | null; seo_description?: string | null; gallery?: { path: string; alt: string }[] };
  let c: C = {};
  if (id !== "new") {
    if (!z.string().uuid().safeParse(id).success) notFound();
    const { data } = await supabase.from("case_studies").select("*").eq("id", id).maybeSingle();
    if (!data) notFound(); c = data;
  }
  const { data: projects } = await supabase.from("projects").select("id,title").order("title");
  const d = c.details ?? {};
  const hasContent = c.content && typeof c.content === "object" && "content" in (c.content as object);
  return (
    <div className="space-y-6">
      <PageHeader title={id === "new" ? "New case study" : "Edit case study"} />
      <p className="max-w-3xl text-sm text-muted">Describe the business problem and your technical decisions. Include outcomes only when verified. Sections you leave empty are not shown publicly.</p>
      <FormShell action={saveCaseStudy} error={error} back="/case-studies">
        {c.id && <input type="hidden" name="id" value={c.id} />}
        <TextField label="Title" name="title" required defaultValue={c.title} />
        <TextField label="Slug" name="slug" defaultValue={c.slug} hint="Leave blank to generate from the title." />
        <AreaField label="Introduction" name="introduction" required rows={3} defaultValue={c.introduction} />
        <TextField label="Industry" name="industry" defaultValue={c.industry} />
        <TextField label="Category" name="category" defaultValue={c.category} />
        <SelectField label="Related project" name="project_id" defaultValue={c.project_id} options={[["", "None"], ...(projects ?? []).map((p): [string, string] => [p.id, p.title])]} />
        <FileField label="Cover image" name="cover" accept="image/jpeg,image/png,image/webp" hint="Max 5 MB." />
        <TextField label="Cover image alt text" name="cover_image_alt" defaultValue={c.cover_image_alt} />
        <TextField label="Technologies" name="technologies" hint="Comma separated" defaultValue={c.technologies?.join(", ")} />
        <AreaField label="Project background" name="background" rows={3} defaultValue={d.background} />
        <AreaField label="Business context" name="business_context" rows={3} defaultValue={d.business_context} />
        <AreaField label="The challenge" name="challenge" rows={3} defaultValue={c.challenge} />
        <AreaField label="Objective" name="objective" rows={3} defaultValue={c.objective} />
        <AreaField label="Goals and requirements" name="goals" rows={3} hint="One per line" defaultValue={d.goals?.join("\n")} />
        <AreaField label="Research and planning" name="research_planning" rows={3} defaultValue={d.research_planning} />
        <AreaField label="My role" name="role" rows={2} defaultValue={d.role} />
        <AreaField label="Solution / technical approach" name="solution" rows={3} defaultValue={c.solution} />
        <AreaField label="Technical approach (extra detail)" name="technical_approach" rows={3} defaultValue={d.technical_approach} />
        <AreaField label="Architecture and implementation" name="architecture" rows={3} defaultValue={d.architecture} />
        <AreaField label="Key decisions" name="key_decisions" rows={3} hint="One per line" defaultValue={d.key_decisions?.join("\n")} />
        <AreaField label="Challenges and solutions" name="challenges_solutions" rows={4} hint="One per line: challenge || solution" defaultValue={d.challenges_solutions?.map((x) => `${x.challenge} || ${x.solution}`).join("\n")} />
        <div><p className="font-medium text-navy">The full story (rich text with content blocks)</p>
          <p className="text-sm text-muted">Use “Content block…” to wrap text as Challenge, Objective, Solution, Process, Technology, Result, Quote or Statistics (verified values only). Use the arrow buttons to reorder sections.</p>
          <div className="mt-1.5"><RichEditor name="content" kind="case-study" callouts initial={hasContent ? c.content : undefined} /></div></div>
        <AreaField label="Outcomes (verified only)" name="outcomes" rows={3} defaultValue={d.outcomes} />
        <AreaField label="Short outcome summary (verified only)" name="outcome" rows={2} defaultValue={c.outcome} />
        <AreaField label="Lessons learned" name="lessons" rows={3} defaultValue={d.lessons} />
        <fieldset className="space-y-4 rounded-xl border border-navy/15 p-4"><legend className="px-2 font-medium text-navy">Screenshots and visuals</legend>
          {c.gallery?.map((g) => (
            <label key={g.path} className="flex min-h-11 items-center gap-3 font-medium text-navy"><input type="checkbox" name="remove_gallery" value={g.path} className="size-5 accent-orange" />Remove: {g.alt}</label>
          ))}
          <FileField label="Add images" name="gallery_files" accept="image/jpeg,image/png,image/webp" multiple hint="Max 5 MB each." />
          <AreaField label="Alt text for new images" name="gallery_alts" rows={3} hint="One line per new image, in the same order as the files." />
        </fieldset>
        <TextField label="Display order" name="display_order" type="number" defaultValue={c.display_order ?? 0} />
        <TextField label="SEO title" name="seo_title" defaultValue={c.seo_title} />
        <AreaField label="SEO description" name="seo_description" rows={2} defaultValue={c.seo_description} />
        <SelectField label="Status" name="status" defaultValue={c.status ?? "draft"} options={STATUS_OPTIONS} />
      </FormShell>
    </div>
  );
}
