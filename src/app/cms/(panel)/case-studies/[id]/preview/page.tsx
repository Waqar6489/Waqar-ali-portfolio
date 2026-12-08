import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { RichText } from "@/components/shared/RichText";

export default async function CaseStudyPreview({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const { data: c } = await supabase.from("case_studies").select("title,introduction,content,status").eq("id", id.data).maybeSingle();
  if (!c) notFound();
  return (
    <div className="max-w-3xl space-y-6">
      <p className="rounded-xl bg-gold-light/40 p-3 text-sm font-medium text-navy">Preview of the story content ({c.status}). Other sections appear on the public page. <Link className="underline" href={adminPath(`/case-studies/${id.data}`)}>Back to editor</Link></p>
      <article className="rounded-2xl bg-white p-6 shadow-card sm:p-10"><h1 className="text-4xl font-bold text-navy">{c.title}</h1><p className="mt-3 text-lg text-muted">{c.introduction}</p><RichText doc={c.content} /></article>
    </div>
  );
}
