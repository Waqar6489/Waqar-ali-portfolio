import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { PageHeader } from "@/components/admin/fields";

const FILTERS = ["all", "unread", "read", "in_progress", "responded", "archived"];

export default async function MessagesAdmin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { supabase } = await requireAdmin();
  const { status } = await searchParams;
  const active = FILTERS.includes(status ?? "") ? status! : "all";
  let q = supabase.from("contact_messages").select("id,reference,full_name,email,project_type,status,owner_notify,created_at").order("created_at", { ascending: false }).limit(100);
  if (active !== "all") q = q.eq("status", active);
  const { data } = await q;
  return (
    <div className="space-y-6">
      <PageHeader title="Contact messages" />
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => <Link key={f} href={adminPath(f === "all" ? "/messages" : `/messages?status=${f}`)} aria-current={active === f ? "page" : undefined}
          className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${active === f ? "border-navy bg-navy text-white" : "border-navy/25 text-navy"}`}>{f.replace("_", " ")}</Link>)}
      </nav>
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((m) => (
          <li key={m.id}><Link href={adminPath(`/messages/${m.id}`)} className="flex flex-wrap items-center justify-between gap-2 p-4 hover:bg-surface">
            <div><p className={`text-navy ${m.status === "unread" ? "font-bold" : "font-medium"}`}>{m.full_name} <span className="font-normal text-muted">· {m.project_type}</span></p>
              <p className="text-sm text-muted">{m.reference} · {new Date(m.created_at).toLocaleString("en-GB")}{m.owner_notify === "failed" ? " · email notification failed" : ""}</p></div>
            <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy">{m.status.replace("_", " ")}</span></Link></li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No messages.</li>}
      </ul>
    </div>
  );
}
