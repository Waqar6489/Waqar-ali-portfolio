import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { AreaField, FileField, FormShell, PageHeader, SelectField, STATUS_OPTIONS, TextField } from "@/components/admin/fields";
import { saveCertificate } from "../actions";

export default async function CertificateForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params; const { error } = await searchParams;
  let c: { id?: string; title?: string; issuer?: string; issue_date?: string | null; credential_id?: string | null; verification_url?: string | null; description?: string | null; status?: string; display_order?: number; file_path?: string | null } = {};
  let signed: string | null = null;
  if (id !== "new") {
    if (!z.string().uuid().safeParse(id).success) notFound();
    const { data } = await supabase.from("certificates").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    c = data;
    if (data.file_path) signed = (await supabase.storage.from("certificates").createSignedUrl(data.file_path, 600)).data?.signedUrl ?? null;
  }
  return (
    <div className="space-y-6">
      <PageHeader title={id === "new" ? "New certificate" : "Edit certificate"} />
      <FormShell action={saveCertificate} error={error} back="/certificates">
        {c.id && <input type="hidden" name="id" value={c.id} />}
        <TextField label="Certificate title" name="title" required defaultValue={c.title} />
        <TextField label="Issuer" name="issuer" required defaultValue={c.issuer} />
        <TextField label="Issue date" name="issue_date" type="date" defaultValue={c.issue_date} />
        <TextField label="Credential ID" name="credential_id" defaultValue={c.credential_id} />
        <TextField label="Verification URL" name="verification_url" type="url" defaultValue={c.verification_url} />
        <AreaField label="Description" name="description" rows={3} defaultValue={c.description} />
        <FileField label="Certificate image or PDF" name="file" accept="image/jpeg,image/png,image/webp,application/pdf"
          hint="Max 10 MB. Stored privately. REDACT personal ID numbers before uploading anything you plan to publish." />
        {signed && <p className="text-sm"><a href={signed} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-blue underline">View current file (link expires in 10 minutes)</a></p>}
        <TextField label="Display order" name="display_order" type="number" defaultValue={c.display_order ?? 0} />
        <SelectField label="Status" name="status" defaultValue={c.status ?? "draft"} options={STATUS_OPTIONS} />
      </FormShell>
    </div>
  );
}
