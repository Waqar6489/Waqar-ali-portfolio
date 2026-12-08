import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteCaseStudy, toggleCaseStudyPublish } from "./actions";

const btn = "inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface";

export default async function CaseStudiesAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("case_studies").select("id,title,industry,status").order("display_order");
  return (
    <div className="space-y-6">
      <PageHeader title="Case studies" newHref="/case-studies/new" newLabel="New case study" />
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-semibold text-navy">{c.title}</p><p className="text-sm text-muted">{c.industry ?? "No industry"} · {c.status}</p></div>
            <div className="flex flex-wrap gap-2">
              <Link href={adminPath(`/case-studies/${c.id}`)} className={btn}>Edit</Link>
              <Link href={adminPath(`/case-studies/${c.id}/preview`)} className={btn}>Preview</Link>
              <form action={toggleCaseStudyPublish}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="publish" value={c.status === "published" ? "0" : "1"} /><button className={btn}>{c.status === "published" ? "Unpublish" : "Publish"}</button></form>
              <form action={deleteCaseStudy}><input type="hidden" name="id" value={c.id} /><ConfirmButton message={`Delete "${c.title}"?`} className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No case studies yet.</li>}
      </ul>
    </div>
  );
}
