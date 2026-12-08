import Link from "next/link";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { deleteFaq, moveFaq, togglePublishFaq } from "./actions";

const icon = "inline-flex size-11 items-center justify-center rounded-full border border-navy/20 text-navy hover:bg-navy hover:text-white";

export default async function FaqsPage() {
  const { supabase } = await requireAdmin();
  const { data: faqs } = await supabase.from("faqs").select("id,question,status,service_id").order("display_order").order("created_at");
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-navy">FAQs</h1>
        <Link href={adminPath("/faqs/new")} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-orange px-5 font-semibold text-navy-900 hover:bg-gold"><Plus aria-hidden className="size-4" />New FAQ</Link>
      </div>
      {faqs?.length ? (
        <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
          {faqs.map((f, i) => (
            <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0 flex-1"><p className="font-semibold text-navy">{f.question}</p>
                <p className="text-sm text-muted">{f.service_id ? "Service FAQ" : "Global"} · {f.status}</p></div>
              <div className="flex items-center gap-2">
                <form action={moveFaq}><input type="hidden" name="id" value={f.id} /><input type="hidden" name="dir" value="up" /><button className={icon} disabled={i === 0} aria-label={`Move up: ${f.question}`}><ArrowUp aria-hidden className="size-4" /></button></form>
                <form action={moveFaq}><input type="hidden" name="id" value={f.id} /><input type="hidden" name="dir" value="down" /><button className={icon} disabled={i === faqs.length - 1} aria-label={`Move down: ${f.question}`}><ArrowDown aria-hidden className="size-4" /></button></form>
                <form action={togglePublishFaq}><input type="hidden" name="id" value={f.id} /><input type="hidden" name="next" value={f.status === "published" ? "draft" : "published"} />
                  <button className="min-h-11 rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface">{f.status === "published" ? "Unpublish" : "Publish"}</button></form>
                <Link href={adminPath(`/faqs/${f.id}`)} className={icon} aria-label={`Edit: ${f.question}`}><Pencil aria-hidden className="size-4" /></Link>
                <form action={deleteFaq}><input type="hidden" name="id" value={f.id} />
                  <ConfirmButton message="Delete this FAQ permanently?" className={`${icon} hover:!bg-red-700`}><Trash2 aria-hidden className="size-4" /><span className="sr-only">Delete: {f.question}</span></ConfirmButton></form>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="rounded-2xl border border-dashed border-navy/20 bg-white p-8 text-muted">No FAQs yet.</p>}
    </div>
  );
}
