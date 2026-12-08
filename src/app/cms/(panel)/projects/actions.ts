"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { csv, dbFail, fail, fileOf, filesOf, flag, intOr, lines, slugify, SLUG_RE, text } from "@/lib/admin/form";
import { removeFromBucket, uploadToBucket } from "@/lib/admin/upload";
import { docToPlain, plainToDoc } from "@/lib/admin/tiptap";
import type { TiptapNode } from "@/components/shared/RichText";

const CATEGORIES = ["Full-Stack Development", "Frontend Development", "Backend Development", "WordPress", "E-commerce", "AI Applications"] as const;
const schema = z.object({
  title: z.string().min(2).max(160), slug: z.string().regex(SLUG_RE, "Slug may contain lowercase letters, numbers and hyphens only"),
  short_description: z.string().min(10, "Short description is too short").max(400),
  category: z.enum(CATEGORIES), status: z.enum(["draft", "published"]),
  project_url: z.string().url().or(z.literal("")), repository_url: z.string().url().or(z.literal("")),
  seo_title: z.string().max(70), seo_description: z.string().max(170),
});
const BUCKET = "portfolio-projects";
const refresh = (slug?: string) => { revalidatePath("/"); revalidatePath("/projects"); if (slug) revalidatePath(`/projects/${slug}`); revalidatePath(adminPath("/projects")); };

export async function saveProject(fd: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = text(fd, "id"); const back = id ? `/projects/${id}` : "/projects/new";
  const parsed = schema.safeParse({ title: text(fd, "title"), slug: text(fd, "slug") || slugify(text(fd, "title")), short_description: text(fd, "short_description"),
    category: text(fd, "category"), status: text(fd, "status"), project_url: text(fd, "project_url"), repository_url: text(fd, "repository_url"),
    seo_title: text(fd, "seo_title"), seo_description: text(fd, "seo_description") });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? "Invalid input");
  const v = parsed.data;

  const challenges = lines(fd, "challenges").map((l) => { const [c, s] = l.split("||").map((x) => x.trim()); return c && s ? { challenge: c, solution: s } : null; }).filter(Boolean);
  const details = { problem: text(fd, "problem"), objectives: lines(fd, "objectives"), responsibilities: lines(fd, "responsibilities"), features: lines(fd, "features"),
    process: text(fd, "process"), technical_implementation: text(fd, "technical_implementation"), challenges, results: text(fd, "results"), lessons: text(fd, "lessons") };

  const row: Record<string, unknown> = { title: v.title, slug: v.slug, short_description: v.short_description, category: v.category, status: v.status,
    project_url: v.project_url || null, repository_url: v.repository_url || null, my_role: text(fd, "my_role") || null, details,
    featured: flag(fd, "featured"), display_order: intOr(fd, "display_order"), seo_title: v.seo_title || null, seo_description: v.seo_description || null };

  // Overview text: only rewrite the stored rich document when the text was actually edited (protects formatting).
  let existing: { full_description: TiptapNode | null; cover_image_path: string | null } | null = null;
  if (id) { const { data } = await supabase.from("projects").select("full_description,cover_image_path").eq("id", id).maybeSingle(); existing = data; }
  const overview = text(fd, "full_description");
  if (overview !== docToPlain(existing?.full_description)) row.full_description = overview ? plainToDoc(overview) : null;

  const cover = fileOf(fd, "cover");
  if (cover) {
    const up = await uploadToBucket(supabase, user.id, cover, { bucket: BUCKET, folder: "covers", allow: ["image"], maxBytes: 5 * 1048576 });
    if ("error" in up) fail(back, up.error);
    await removeFromBucket(supabase, BUCKET, existing?.cover_image_path);
    row.cover_image_path = up.path;
  }
  if (text(fd, "cover_image_alt")) row.cover_image_alt = text(fd, "cover_image_alt");

  const { data: saved, error } = id ? await supabase.from("projects").update(row).eq("id", id).select("id,slug").single() : await supabase.from("projects").insert(row).select("id,slug").single();
  if (error || !saved) dbFail(back, error ?? { message: "no row" });

  // Technologies: replace
  await supabase.from("project_technologies").delete().eq("project_id", saved.id);
  const techs = Array.from(new Set(csv(fd, "technologies"))).map((name, i) => ({ project_id: saved.id, name, display_order: i + 1 }));
  if (techs.length) { const { error: e } = await supabase.from("project_technologies").insert(techs); if (e) dbFail(back, e); }

  // Gallery: remove ticked, then add new uploads (alt text required for every image)
  for (const gid of fd.getAll("remove_gallery").map(String).filter((x) => z.string().uuid().safeParse(x).success)) {
    const { data: g } = await supabase.from("project_gallery").select("image_path").eq("id", gid).eq("project_id", saved.id).maybeSingle();
    if (g) { await supabase.from("project_gallery").delete().eq("id", gid); await removeFromBucket(supabase, BUCKET, g.image_path); }
  }
  const files = filesOf(fd, "gallery_files"); const alts = lines(fd, "gallery_alts");
  if (files.length) {
    if (alts.length !== files.length) fail(`/projects/${saved.id}`, `Provide one alt text line for each of the ${files.length} new image(s).`);
    const { count } = await supabase.from("project_gallery").select("*", { count: "exact", head: true }).eq("project_id", saved.id);
    let order = count ?? 0;
    for (const [i, f] of files.entries()) {
      const up = await uploadToBucket(supabase, user.id, f, { bucket: BUCKET, folder: "gallery", allow: ["image"], maxBytes: 5 * 1048576, alt: alts[i] });
      if ("error" in up) fail(`/projects/${saved.id}`, up.error);
      const { error: ge } = await supabase.from("project_gallery").insert({ project_id: saved.id, image_path: up.path, alt_text: alts[i], display_order: ++order });
      if (ge) dbFail(`/projects/${saved.id}`, ge);
    }
  }
  refresh(saved.slug); redirect(adminPath("/projects"));
}

export async function deleteProject(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const [{ data: p }, { data: g }] = await Promise.all([
    supabase.from("projects").select("slug,cover_image_path").eq("id", id).maybeSingle(),
    supabase.from("project_gallery").select("image_path").eq("project_id", id),
  ]);
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) dbFail("/projects", error);
  await removeFromBucket(supabase, BUCKET, p?.cover_image_path);
  for (const x of g ?? []) await removeFromBucket(supabase, BUCKET, x.image_path);
  refresh(p?.slug);
}
