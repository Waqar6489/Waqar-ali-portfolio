import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";

type Stat = { label: string; value: number; href: string };

export default async function OverviewPage() {
  const { supabase } = await requireAdmin();
  const head = (table: string) => supabase.from(table).select("*", { count: "exact", head: true });
  const n = (r: { count: number | null }) => r.count ?? 0;
  const [pubProjects, draftProjects, pubBlogs, studies, certs, testimonials, unread, recent] = await Promise.all([
    head("projects").eq("status", "published").then(n),
    head("projects").eq("status", "draft").then(n),
    head("blog_posts").eq("status", "published").then(n),
    head("case_studies").then(n),
    head("certificates").then(n),
    head("testimonials").eq("approved", true).eq("status", "published").then(n),
    head("contact_messages").eq("status", "unread").then(n),
    supabase.from("contact_messages").select("id,reference,full_name,project_type,status,created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  const stats: Stat[] = [
    { label: "Published projects", value: pubProjects, href: "/projects" }, { label: "Draft projects", value: draftProjects, href: "/projects" },
    { label: "Published blogs", value: pubBlogs, href: "/blogs" }, { label: "Case studies", value: studies, href: "/case-studies" },
    { label: "Certificates", value: certs, href: "/certificates" }, { label: "Approved testimonials", value: testimonials, href: "/testimonials" },
    { label: "Unread messages", value: unread, href: "/messages" },
  ];
  const quick = [["New FAQ", "/faqs/new"], ["New project", "/projects"], ["New blog post", "/blogs"], ["View messages", "/messages"]];

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-navy">Overview</h1>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}><Link href={adminPath(s.href)} className="block rounded-2xl border border-navy/10 bg-white p-5 shadow-card hover:border-orange">
            <p className="text-4xl font-bold text-navy">{s.value}</p><p className="mt-1 text-sm text-muted">{s.label}</p></Link></li>
        ))}
      </ul>
      <section aria-labelledby="quick"><h2 id="quick" className="text-xl font-bold text-navy">Quick actions</h2>
        <ul className="mt-3 flex flex-wrap gap-3">{quick.map(([l, h]) => <li key={l}><Link href={adminPath(h)} className="inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-brand-blue">{l}</Link></li>)}</ul></section>
      <section aria-labelledby="recent"><h2 id="recent" className="text-xl font-bold text-navy">Recent contact submissions</h2>
        {recent.data?.length ? (
          <ul className="mt-3 divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white">
            {recent.data.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div><p className="font-semibold text-navy">{m.full_name}</p><p className="text-sm text-muted">{m.project_type} · {m.reference}</p></div>
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy">{m.status}</span></li>
            ))}
          </ul>
        ) : <p className="mt-3 rounded-2xl border border-dashed border-navy/20 bg-white p-6 text-muted">No messages yet.</p>}
      </section>
    </div>
  );
}
