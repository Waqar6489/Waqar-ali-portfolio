"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { csv, dbFail, fail, fileOf, flag, intOr, slugify, SLUG_RE, text } from "@/lib/admin/form";
import { removeFromBucket, uploadToBucket } from "@/lib/admin/upload";
import { docToPlain } from "@/lib/admin/tiptap";
import type { TiptapNode } from "@/components/shared/RichText";

const docField = z.string().max(600_000).transform((s, ctx) => {
  try { const j = JSON.parse(s); if (j?.type !== "doc") throw new Error(); return j as TiptapNode; }
  catch { ctx.addIssue({ code: "custom", message: "The article content is not valid." }); return z.NEVER; }
});
const schema = z.object({
  title: z.string().min(3).max(200), slug: z.string().regex(SLUG_RE, "Slug may contain lowercase letters, numbers and hyphens only"),
  short_description: z.string().min(10, "Short description is too short").max(400), content: docField,
  author: z.string().min(2).max(120), seo_title: z.string().max(70), seo_description: z.string().max(170),
  featured_image_alt: z.string().max(300),
});
const refresh = (slug?: string) => { revalidatePath("/"); revalidatePath("/blog"); if (slug) revalidatePath(`/blog/${slug}`); revalidatePath(adminPath("/blogs")); };

export async function saveBlog(fd: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = text(fd, "id"); const back = id ? `/blogs/${id}` : "/blogs/new";
  const intent = text(fd, "intent") === "publish" ? "publish" : "draft";
  const parsed = schema.safeParse({ title: text(fd, "title"), slug: text(fd, "slug") || slugify(text(fd, "title")), short_description: text(fd, "short_description"),
    content: text(fd, "content") || '{"type":"doc"}', author: text(fd, "author") || "Waqar Ali", seo_title: text(fd, "seo_title"), seo_description: text(fd, "seo_description"), featured_image_alt: text(fd, "featured_image_alt") });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? "Invalid input");
  const v = parsed.data;
  if (intent === "publish" && !docToPlain(v.content).trim()) fail(back, "Add some article content before publishing.");

  // category: pick existing or create a new one
  let category_id: string | null = text(fd, "category_id") || null;
  const newCat = text(fd, "new_category");
  if (newCat) {
    const { data, error } = await supabase.from("blog_categories").upsert({ slug: slugify(newCat), name: newCat }, { onConflict: "slug" }).select("id").single();
    if (error || !data) dbFail(back, error ?? { message: "no row" }); category_id = data.id;
  }
  const words = docToPlain(v.content).split(/\s+/).filter(Boolean).length;
  const dateRaw = text(fd, "published_at");
  const published_at = dateRaw ? new Date(dateRaw).toISOString() : null;

  const row: Record<string, unknown> = { title: v.title, slug: v.slug, short_description: v.short_description, content: v.content, author: v.author,
    category_id, featured: flag(fd, "featured"), seo_title: v.seo_title || null, seo_description: v.seo_description || null, featured_image_alt: v.featured_image_alt || null,
    reading_time_minutes: intOr(fd, "reading_time_minutes") || Math.max(1, Math.ceil(words / 200)),
    status: intent === "publish" ? "published" : "draft" };
  if (intent === "publish") row.published_at = published_at ?? new Date().toISOString();
  else if (published_at) row.published_at = published_at;

  let existingImage: string | null = null;
  if (id) { const { data } = await supabase.from("blog_posts").select("featured_image_path").eq("id", id).maybeSingle(); existingImage = data?.featured_image_path ?? null; }
  const image = fileOf(fd, "featured_image");
  if (image) {
    const up = await uploadToBucket(supabase, user.id, image, { bucket: "blog-images", folder: "featured", allow: ["image"], maxBytes: 5 * 1048576, alt: v.featured_image_alt });
    if ("error" in up) fail(back, up.error);
    await removeFromBucket(supabase, "blog-images", existingImage); row.featured_image_path = up.path;
  }
  const { data: saved, error } = id ? await supabase.from("blog_posts").update(row).eq("id", id).select("id,slug").single() : await supabase.from("blog_posts").insert(row).select("id,slug").single();
  if (error || !saved) dbFail(back, error ?? { message: "no row" });

  // tags: upsert by slug, then replace the join rows
  const names = Array.from(new Set(csv(fd, "tags")));
  await supabase.from("blog_post_tags").delete().eq("post_id", saved.id);
  if (names.length) {
    const { data: tags, error: te } = await supabase.from("blog_tags").upsert(names.map((n) => ({ slug: slugify(n), name: n })), { onConflict: "slug" }).select("id");
    if (te || !tags) dbFail(back, te ?? { message: "no tags" });
    const { error: je } = await supabase.from("blog_post_tags").insert(tags.map((t) => ({ post_id: saved.id, tag_id: t.id })));
    if (je) dbFail(back, je);
  }
  refresh(saved.slug);
  redirect(adminPath(intent === "draft" ? `/blogs/${saved.id}?saved=1` : "/blogs"));
}

export async function toggleBlogPublish(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id")); const publish = text(fd, "publish") === "1";
  const { data: p } = await supabase.from("blog_posts").select("slug,published_at").eq("id", id).maybeSingle();
  const { error } = await supabase.from("blog_posts").update(publish ? { status: "published", published_at: p?.published_at ?? new Date().toISOString() } : { status: "draft" }).eq("id", id);
  if (error) dbFail("/blogs", error);
  refresh(p?.slug);
}

export async function deleteBlog(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { data: p } = await supabase.from("blog_posts").select("slug,featured_image_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) dbFail("/blogs", error);
  await removeFromBucket(supabase, "blog-images", p?.featured_image_path);
  refresh(p?.slug);
}

export async function addCategory(fd: FormData) {
  const { supabase } = await requireAdmin();
  const name = z.string().trim().min(2).max(60).safeParse(text(fd, "name"));
  if (!name.success) fail("/blogs/taxonomy", "Category name must be 2-60 characters.");
  const { error } = await supabase.from("blog_categories").upsert({ slug: slugify(name.data), name: name.data }, { onConflict: "slug" });
  if (error) dbFail("/blogs/taxonomy", error);
  revalidatePath(adminPath("/blogs/taxonomy"));
}
export async function deleteTaxonomy(fd: FormData) {
  const { supabase } = await requireAdmin();
  const table = z.enum(["blog_categories", "blog_tags"]).parse(text(fd, "table"));
  const id = z.string().uuid().parse(text(fd, "id"));
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) dbFail("/blogs/taxonomy", error);
  revalidatePath(adminPath("/blogs/taxonomy")); revalidatePath("/blog");
}
