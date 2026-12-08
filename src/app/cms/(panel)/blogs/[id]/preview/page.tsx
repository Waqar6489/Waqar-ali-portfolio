import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { RichText, getToc } from "@/components/shared/RichText";
import { TableOfContents } from "@/components/shared/TableOfContents";

export default async function BlogPreview({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const { data: p } = await supabase.from("blog_posts").select("title,short_description,content,status,author").eq("id", id.data).maybeSingle();
  if (!p) notFound();
  return (
    <div className="max-w-3xl space-y-6">
      <p className="rounded-xl bg-gold-light/40 p-3 text-sm font-medium text-navy">Preview ({p.status}). <Link className="underline" href={adminPath(`/blogs/${id.data}`)}>Back to editor</Link></p>
      <article className="rounded-2xl bg-white p-6 shadow-card sm:p-10">
        <h1 className="text-4xl font-bold text-navy">{p.title}</h1><p className="mt-3 text-lg text-muted">{p.short_description}</p>
        <div className="mt-6"><TableOfContents items={getToc(p.content)} /></div>
        <RichText doc={p.content} />
      </article>
    </div>
  );
}
