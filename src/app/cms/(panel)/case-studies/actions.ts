"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { csv, dbFail, fail, fileOf, filesOf, intOr, lines, slugify, SLUG_RE, text } from "@/lib/admin/form";
import { removeFromBucket, uploadToBucket } from "@/lib/admin/upload";
import type { TiptapNode } from "@/components/shared/RichText";

const BUCKET = "case-study-images";
const docField = z.string().max(600_000).transform((s, ctx) => {
  try { const j = JSON.parse(s); if (j?.type !== "doc") throw new Error(); return j as TiptapNode; }
  catch { ctx.addIssue({ code: "custom", message: "The story content is not valid." }); return z.NEVER; }
});
const schema = z.object({
  title: z.string().min(3).max(200), slug: z.string().regex(SLUG_RE, "Slug may contain lowercase letters, numbers and hyphens only"),
  introduction: z.string().min(10, "Introduction is too short").max(600), status: z.enum(["draft", "published"]),
  project_id: z.string().uuid().or(z.literal("")), content: docField, seo_title: z.string().max(70), seo_description: z.string().max(170),
});
type G = { path: string; alt: string };
type Existing = { cover_image_path: string | null; gallery: G[] };
const refresh = (slug?: string) => { revalidatePath("/"); revalidatePath("/case-studies"); if (slug) revalidatePath(`/case-studies/${slug}`); revalidatePath(adminPath("/case-studies")); };

export async function saveCaseStudy(fd: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = text(fd, "id"); const back = id ? `/case-studies/${id}` : "/case-studies/new";
  const parsed = schema.safeParse({ title: text(fd, "title"), slug: text(fd, "slug") || slugify(text(fd, "title")), introduction: text(fd, "introduction"), status: text(fd, "status"),
    project_id: text(fd, "project_id"), content: text(fd, "content") || '{"type":"doc"}', seo_title: text(fd, "seo_title"), seo_description: text(fd, "seo_description") });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? "Invalid input");
  const v = parsed.data;

  const pairs = lines(fd, "challenges_solutions").map((l) => { const [c, s] = l.split("||").map((x) => x.trim()); return c && s ? { challenge: c, solution: s } : null; }).filter(Boolean);
  const details = { background: text(fd, "background"), business_context: text(fd, "business_context"), goals: lines(fd, "goals"), research_planning: text(fd, "research_planning"),
    role: text(fd, "role"), technical_approach: text(fd, "technical_approach"), architecture: text(fd, "architecture"), key_decisions: lines(fd, "key_decisions"),
    challenges_solutions: pairs, outcomes: text(fd, "outcomes"), lessons: text(fd, "lessons") };

  const row: Record<string, unknown> = { title: v.title, slug: v.slug, introduction: v.introduction, industry: text(fd, "industry") || null, category: text(fd, "category") || null,
    challenge: text(fd, "challenge") || null, objective: text(fd, "objective") || null, solution: text(fd, "solution") || null, outcome: text(fd, "outcome") || null,
    technologies: csv(fd, "technologies"), project_id: v.project_id || null, content: v.content, details, status: v.status, display_order: intOr(fd, "display_order"),
    seo_title: v.seo_title || null, seo_description: v.seo_description || null };
  if (text(fd, "cover_image_alt")) row.cover_image_alt = text(fd, "cover_image_alt");

  let existing: Existing | null = null;
  if (id) { const { data } = await supabase.from("case_studies").select("cover_image_path,gallery").eq("id", id).maybeSingle(); existing = data as Existing | null; }

  const cover = fileOf(fd, "cover");
  if (cover) {
    const up = await uploadToBucket(supabase, user.id, cover, { bucket: BUCKET, folder: "covers", allow: ["image"], maxBytes: 5 * 1048576 });
    if ("error" in up) fail(back, up.error);
    await removeFromBucket(supabase, BUCKET, existing?.cover_image_path); row.cover_image_path = up.path;
  }

  // gallery (jsonb): drop ticked, append new uploads with required alt text
  const removals = new Set(fd.getAll("remove_gallery").map(String));
  const kept = (existing?.gallery ?? []).filter((g) => !removals.has(g.path));
  for (const g of (existing?.gallery ?? []).filter((g) => removals.has(g.path))) await removeFromBucket(supabase, BUCKET, g.path);
  const files = filesOf(fd, "gallery_files"); const alts = lines(fd, "gallery_alts");
  if (files.length && alts.length !== files.length) fail(back, `Provide one alt text line for each of the ${files.length} new image(s).`);
  const added: G[] = [];
  for (const [i, f] of files.entries()) {
    const up = await uploadToBucket(supabase, user.id, f, { bucket: BUCKET, folder: "gallery", allow: ["image"], maxBytes: 5 * 1048576, alt: alts[i] });
    if ("error" in up) fail(back, up.error); added.push({ path: up.path, alt: alts[i]! });
  }
  row.gallery = [...kept, ...added];

  const { data: saved, error } = id ? await supabase.from("case_studies").update(row).eq("id", id).select("id,slug").single() : await supabase.from("case_studies").insert(row).select("id,slug").single();
  if (error || !saved) dbFail(back, error ?? { message: "no row" });
  refresh(saved.slug); redirect(adminPath("/case-studies"));
}

export async function toggleCaseStudyPublish(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { data: c } = await supabase.from("case_studies").select("slug").eq("id", id).maybeSingle();
  const { error } = await supabase.from("case_studies").update({ status: text(fd, "publish") === "1" ? "published" : "draft" }).eq("id", id);
  if (error) dbFail("/case-studies", error); refresh(c?.slug);
}

export async function deleteCaseStudy(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { data: c } = await supabase.from("case_studies").select("slug,cover_image_path,gallery").eq("id", id).maybeSingle();
  const { error } = await supabase.from("case_studies").delete().eq("id", id);
  if (error) dbFail("/case-studies", error);
  await removeFromBucket(supabase, BUCKET, c?.cover_image_path);
  for (const g of (c?.gallery as G[] | undefined) ?? []) await removeFromBucket(supabase, BUCKET, g.path);
  refresh(c?.slug);
}
