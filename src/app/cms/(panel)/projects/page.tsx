import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteProject } from "./actions";

export default async function ProjectsAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("projects").select("id,title,category,status,featured,display_order").order("display_order");
  return (
    <div className="space-y-6">
      <PageHeader title="Projects" newHref="/projects/new" newLabel="New project" />
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-semibold text-navy">{p.title}</p><p className="text-sm text-muted">{p.category} · {p.status}{p.featured ? " · featured" : ""} · order {p.display_order}</p></div>
            <div className="flex gap-2">
              <Link href={adminPath(`/projects/${p.id}`)} className="inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface">Edit</Link>
              <form action={deleteProject}><input type="hidden" name="id" value={p.id} /><ConfirmButton message={`Delete "${p.title}" and its images?`} className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No projects yet.</li>}
      </ul>
    </div>
  );
}
