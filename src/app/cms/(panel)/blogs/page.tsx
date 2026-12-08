import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { deleteBlog, toggleBlogPublish } from "./actions";

const btn = "inline-flex min-h-11 items-center rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:bg-surface";

export default async function BlogsAdmin() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("blog_posts").select("id,title,status,featured,published_at").order("created_at", { ascending: false });
  return (
    <div className="space-y-6">
      <PageHeader title="Blog posts" newHref="/blogs/new" newLabel="New article" />
      <Link href={adminPath("/blogs/taxonomy")} className="inline-block font-semibold text-brand-blue underline">Manage categories and tags</Link>
      <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white shadow-card">
        {data?.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div><p className="font-semibold text-navy">{p.title}</p><p className="text-sm text-muted">{p.status}{p.featured ? " · featured" : ""}{p.published_at ? ` · ${new Date(p.published_at).toLocaleDateString("en-GB")}` : ""}</p></div>
            <div className="flex flex-wrap gap-2">
              <Link href={adminPath(`/blogs/${p.id}`)} className={btn}>Edit</Link>
              <Link href={adminPath(`/blogs/${p.id}/preview`)} className={btn}>Preview</Link>
              <form action={toggleBlogPublish}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="publish" value={p.status === "published" ? "0" : "1"} /><button className={btn}>{p.status === "published" ? "Unpublish" : "Publish"}</button></form>
              <form action={deleteBlog}><input type="hidden" name="id" value={p.id} /><ConfirmButton message={`Delete "${p.title}"?`} className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form>
            </div>
          </li>
        ))}
        {!data?.length && <li className="p-8 text-muted">No articles yet.</li>}
      </ul>
    </div>
  );
}
