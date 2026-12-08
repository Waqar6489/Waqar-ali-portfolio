import { requireAdmin } from "@/lib/auth/admin";
import { AreaField, CheckField, FormShell, PageHeader, TextField } from "@/components/admin/fields";
import { saveProfile } from "./actions";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const { supabase } = await requireAdmin();
  const { error, saved } = await searchParams;
  const { data: p } = await supabase.from("profiles").select("*").limit(1).maybeSingle();
  return (
    <div className="space-y-6">
      <PageHeader title="Profile / Site settings" />
      {saved && <p role="status" className="max-w-3xl rounded-xl bg-emerald-50 p-3 text-emerald-800">Saved.</p>}
      <FormShell action={saveProfile} error={error} back="">
        {p?.id && <input type="hidden" name="id" value={p.id} />}
        <TextField label="Full name" name="full_name" required defaultValue={p?.full_name ?? "Waqar Ali"} />
        <TextField label="Professional title" name="title" required defaultValue={p?.title ?? "Software Engineer | Full-Stack Web Developer"} />
        <AreaField label="Short bio" name="bio" rows={4} defaultValue={p?.bio} />
        <TextField label="Public contact email" name="public_email" type="email" defaultValue={p?.public_email} />
        <TextField label="GitHub URL" name="github_url" type="url" defaultValue={p?.github_url} />
        <TextField label="LinkedIn URL" name="linkedin_url" type="url" defaultValue={p?.linkedin_url} />
        <CheckField label='Show "Available for opportunities" on the homepage' name="available_for_work" defaultChecked={p?.available_for_work} />
      </FormShell>
    </div>
  );
}
