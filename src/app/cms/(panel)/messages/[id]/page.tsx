import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteMessage, retryNotification, setMessageStatus } from "../actions";

const ACTIONS: [string, string][] = [["unread", "Mark unread"], ["read", "Mark read"], ["in_progress", "In progress"], ["responded", "Responded"], ["archived", "Archive"]];

export default async function MessageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const { data: m } = await supabase.from("contact_messages").select("*").eq("id", id.data).maybeSingle();
  if (!m) notFound();
  if (m.status === "unread") await supabase.from("contact_messages").update({ status: "read" }).eq("id", m.id); // opening marks as read
  const status = m.status === "unread" ? "read" : m.status;
  const rows: [string, string | null][] = [["Reference", m.reference], ["Name", m.full_name], ["Email", m.email], ["Company", m.company], ["Project type", m.project_type], ["Budget", m.budget_range], ["Received", new Date(m.created_at).toLocaleString("en-GB")], ["Owner email notification", m.owner_notify], ["Email error", m.notify_error]];
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title={`Message from ${m.full_name}`} />
      <dl className="grid gap-3 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:grid-cols-2">
        {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="break-words font-medium text-navy">{k === "Email" ? <a className="text-brand-blue underline" href={`mailto:${v}`}>{v}</a> : v}</dd></div>)}
      </dl>
      <section aria-labelledby="msg" className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card"><h2 id="msg" className="text-label text-muted">Message</h2><p className="mt-3 whitespace-pre-wrap text-lg">{m.message}</p></section>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Set status">
        {ACTIONS.map(([s, label]) => (
          <form key={s} action={setMessageStatus}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="status" value={s} />
            <button aria-pressed={status === s} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${status === s ? "border-navy bg-navy text-white" : "border-navy/25 text-navy hover:bg-surface"}`}>{label}</button></form>
        ))}
        {m.owner_notify !== "sent" && (
          <form action={retryNotification}><input type="hidden" name="id" value={m.id} /><button className="min-h-11 rounded-full bg-orange px-4 text-sm font-semibold text-navy-900 hover:bg-gold">Retry email notification</button></form>
        )}
        <form action={deleteMessage}><input type="hidden" name="id" value={m.id} /><ConfirmButton message="Delete this message permanently?" className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
      </div>
    </div>
  );
}
