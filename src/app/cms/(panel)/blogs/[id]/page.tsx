import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { RichEditor } from "@/components/editor/RichEditor";
import { AreaField, CheckField, FileField, PageHeader, SelectField, TextField } from "@/components/admin/fields";
import { saveBlog } from "../actions";

export default async function BlogForm({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; saved?: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params; const { error, saved } = await searchParams;
  type P = { id?: string; title?: string; slug?: string; short_description?: string; content?: unknown; featured_image_alt?: string | null; category_id?: string | null; author?: string; reading_time_minutes?: number | null; published_at?: string | null; featured?: boolean; seo_title?: string | null; seo_description?: string | null; status?: string; blog_post_tags?: { blog_tags: { name: string } | null }[] };
  let p: P = {};
  if (id !== "new") {
    if (!z.string().uuid().safeParse(id).success) notFound();
    const { data } = await supabase.from("blog_posts").select("*,blog_post_tags(blog_tags(name))").eq("id", id).maybeSingle();
    if (!data) notFound(); p = data;
  }
  const { data: cats } = await supabase.from("blog_categories").select("id,name").order("name");
  const tags = (p.blog_post_tags ?? []).flatMap((t) => (t.blog_tags ? [t.blog_tags.name] : [])).join(", ");
  const localDate = p.published_at ? new Date(p.published_at).toISOString().slice(0, 16) : "";
  const hasContent = p.content && typeof p.content === "object" && "content" in (p.content as object);
  return (
    <div className="space-y-6">
      <PageHeader title={id === "new" ? "New article" : "Edit article"} />
      {saved && <p role="status" className="max-w-4xl rounded-xl bg-emerald-50 p-3 text-emerald-800">Draft saved.</p>}
      <form action={saveBlog} className="max-w-4xl space-y-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {p.id && <input type="hidden" name="id" value={p.id} />}
        <TextField label="Title" name="title" required defaultValue={p.title} />
        <TextField label="Slug" name="slug" defaultValue={p.slug} hint="Leave blank to generate from the title." />
        <AreaField label="Short description" name="short_description" required rows={3} defaultValue={p.short_description} />
        <FileField label="Featured image" name="featured_image" accept="image/jpeg,image/png,image/webp" hint="Max 5 MB." />
        <TextField label="Featured image alt text" name="featured_image_alt" defaultValue={p.featured_image_alt} />
        <SelectField label="Category" name="category_id" defaultValue={p.category_id} options={[["", "None"], ...(cats ?? []).map((c): [string, string] => [c.id, c.name])]} />
        <TextField label="Or create a new category" name="new_category" />
        <TextField label="Tags" name="tags" hint="Comma separated" defaultValue={tags} />
        <div><p className="font-medium text-navy">Content</p><div className="mt-1.5"><RichEditor name="content" kind="blog" initial={hasContent ? p.content : undefined} /></div></div>
        <TextField label="Author" name="author" defaultValue={p.author ?? "Waqar Ali"} />
        <TextField label="Reading time (minutes)" name="reading_time_minutes" type="number" defaultValue={p.reading_time_minutes} hint="Leave blank to calculate automatically." />
        <TextField label="Publication date" name="published_at" type="datetime-local" defaultValue={localDate} hint="Leave blank to publish immediately when you press Publish." />
        <TextField label="SEO title" name="seo_title" defaultValue={p.seo_title} />
        <AreaField label="SEO description" name="seo_description" rows={2} defaultValue={p.seo_description} />
        <CheckField label="Featured post" name="featured" defaultChecked={p.featured} />
        <p className="text-sm text-muted">Current status: <strong>{p.status ?? "new"}</strong></p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button type="submit" name="intent" value="draft" className="min-h-12 rounded-full border border-navy px-6 font-semibold text-navy hover:bg-surface">Save draft</button>
          <button type="submit" name="intent" value="publish" className="min-h-12 rounded-full bg-orange px-6 font-semibold text-navy-900 hover:bg-gold">{p.status === "published" ? "Update published article" : "Publish"}</button>
          {p.id && <Link href={adminPath(`/blogs/${p.id}/preview`)} className="inline-flex min-h-12 items-center px-4 font-semibold text-brand-blue underline">Preview</Link>}
          <Link href={adminPath("/blogs")} className="inline-flex min-h-12 items-center px-4 font-semibold text-navy">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
