import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { AreaField, FormShell, PageHeader, SelectField, STATUS_OPTIONS, TextField } from "@/components/admin/fields";
import { serviceIconNames } from "@/components/shared/icons";
import { saveService } from "../actions";

export default async function ServiceForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params; const { error } = await searchParams;
  let s: { id?: string; title?: string; slug?: string; description?: string; icon?: string; status?: string; display_order?: number; details?: { problem?: string; solution?: string; technologies?: string[] } } = {};
  let features: string[] = [];
  if (id !== "new") {
    if (!z.string().uuid().safeParse(id).success) notFound();
    const { data } = await supabase.from("services").select("id,title,slug,description,icon,status,display_order,details,service_features(text,display_order)").eq("id", id).maybeSingle();
    if (!data) notFound();
    s = data; features = [...data.service_features].sort((a, b) => a.display_order - b.display_order).map((f) => f.text);
  }
  return (
    <div className="space-y-6">
      <PageHeader title={id === "new" ? "New service" : "Edit service"} />
      <FormShell action={saveService} error={error} back="/services">
        {s.id && <input type="hidden" name="id" value={s.id} />}
        <TextField label="Title" name="title" required defaultValue={s.title} maxLength={120} />
        <TextField label="Slug" name="slug" defaultValue={s.slug} hint="Leave blank to generate from the title." />
        <AreaField label="Description" name="description" required rows={3} defaultValue={s.description} />
        <SelectField label="Icon" name="icon" defaultValue={s.icon ?? serviceIconNames[0]} options={serviceIconNames.map((n) => [n, n])} />
        <AreaField label="Business problem" name="problem" rows={3} defaultValue={s.details?.problem} />
        <AreaField label="Solution" name="solution" rows={3} defaultValue={s.details?.solution} />
        <TextField label="Suitable technologies" name="technologies" hint="Comma separated" defaultValue={s.details?.technologies?.join(", ")} />
        <AreaField label="Features" name="features" rows={5} hint="One feature per line" defaultValue={features.join("\n")} />
        <TextField label="Display order" name="display_order" type="number" defaultValue={s.display_order ?? 0} />
        <SelectField label="Status" name="status" defaultValue={s.status ?? "draft"} options={STATUS_OPTIONS} />
      </FormShell>
    </div>
  );
}
