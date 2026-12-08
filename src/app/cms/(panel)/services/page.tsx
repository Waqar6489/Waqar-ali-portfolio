import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteService } from "./actions";

export default async function ServicesAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("services").select("id,title,status,display_order").order("display_order");
  return (
    <div className="space-y-6">
      <PageHeader title="Services" newHref="/services/new" newLabel="New service" />
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-semibold text-navy">{s.title}</p><p className="text-sm text-muted">Order {s.display_order} · {s.status}</p></div>
            <div className="flex gap-2">
              <Link href={adminPath(`/services/${s.id}`)} className="inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface">Edit</Link>
              <form action={deleteService}><input type="hidden" name="id" value={s.id} /><ConfirmButton message={`Delete "${s.title}"?`} className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No services yet.</li>}
      </ul>
    </div>
  );
}
