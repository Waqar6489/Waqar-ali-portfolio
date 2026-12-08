import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteTestimonial } from "./actions";

export default async function TestimonialsAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("testimonials").select("id,client_name,company,approved,status").order("display_order");
  return (
    <div className="space-y-6">
      <PageHeader title="Testimonials" newHref="/testimonials/new" newLabel="New testimonial" />
      <p className="text-sm text-muted">A testimonial appears publicly only when it is <strong>approved</strong> and <strong>published</strong>.</p>
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((t) => (
          <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-semibold text-navy">{t.client_name}{t.company ? `, ${t.company}` : ""}</p><p className="text-sm text-muted">{t.approved ? "Approved" : "Not approved"} · {t.status}</p></div>
            <div className="flex gap-2">
              <Link href={adminPath(`/testimonials/${t.id}`)} className="inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface">Edit</Link>
              <form action={deleteTestimonial}><input type="hidden" name="id" value={t.id} /><ConfirmButton message="Delete this testimonial?" className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No testimonials yet. Only add real feedback you have permission to publish.</li>}
      </ul>
    </div>
  );
}
