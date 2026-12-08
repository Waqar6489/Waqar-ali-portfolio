import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { AreaField, CheckField, FileField, FormShell, PageHeader, SelectField, STATUS_OPTIONS, TextField } from "@/components/admin/fields";
import { saveTestimonial } from "../actions";

export default async function TestimonialForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params; const { error } = await searchParams;
  let t: { id?: string; client_name?: string; position?: string | null; company?: string | null; feedback?: string; project_id?: string | null; approved?: boolean; status?: string; display_order?: number } = {};
  if (id !== "new") {
    if (!z.string().uuid().safeParse(id).success) notFound();
    const { data } = await supabase.from("testimonials").select("*").eq("id", id).maybeSingle();
    if (!data) notFound(); t = data;
  }
  const { data: projects } = await supabase.from("projects").select("id,title").order("title");
  return (
    <div className="space-y-6">
      <PageHeader title={id === "new" ? "New testimonial" : "Edit testimonial"} />
      <FormShell action={saveTestimonial} error={error} back="/testimonials">
        {t.id && <input type="hidden" name="id" value={t.id} />}
        <TextField label="Client name" name="client_name" required defaultValue={t.client_name} />
        <TextField label="Position" name="position" defaultValue={t.position} />
        <TextField label="Company" name="company" defaultValue={t.company} hint="Only if the client approved publishing it." />
        <AreaField label="Feedback" name="feedback" required rows={5} defaultValue={t.feedback} />
        <FileField label="Client image (optional)" name="image" accept="image/jpeg,image/png,image/webp" hint="Max 2 MB. Only with the client's permission." />
        <SelectField label="Related project" name="project_id" defaultValue={t.project_id} options={[["", "None"], ...(projects ?? []).map((p): [string, string] => [p.id, p.title])]} />
        <CheckField label="Client has approved publication" name="approved" defaultChecked={t.approved} />
        <TextField label="Display order" name="display_order" type="number" defaultValue={t.display_order ?? 0} />
        <SelectField label="Status" name="status" defaultValue={t.status ?? "draft"} options={STATUS_OPTIONS} />
      </FormShell>
    </div>
  );
}
