import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteCertificate } from "./actions";

export default async function CertificatesAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("certificates").select("id,title,issuer,status,file_path").order("display_order");
  return (
    <div className="space-y-6">
      <PageHeader title="Certificates" newHref="/certificates/new" newLabel="New certificate" />
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-semibold text-navy">{c.title}</p><p className="text-sm text-muted">{c.issuer} · {c.status} · {c.file_path ? "file attached" : "no file"}</p></div>
            <div className="flex gap-2">
              <Link href={adminPath(`/certificates/${c.id}`)} className="inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface">Edit</Link>
              <form action={deleteCertificate}><input type="hidden" name="id" value={c.id} /><ConfirmButton message={`Delete "${c.title}" and its file?`} className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No certificates yet.</li>}
      </ul>
    </div>
  );
}
