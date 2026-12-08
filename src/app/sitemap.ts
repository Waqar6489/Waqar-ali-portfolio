import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPublicClient } from "@/lib/supabase/public";

export const revalidate = 3600;
type Row = { slug: string; updated_at: string };

/** Only published content appears. Drafts and the private admin area are never listed. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();
  const statics: MetadataRoute.Sitemap = ["", "/about", "/services", "/projects", "/case-studies", "/blog", "/contact", "/privacy-policy", "/terms-of-service"]
    .map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: p === "" ? "weekly" : "monthly", priority: p === "" ? 1 : p.includes("privacy") || p.includes("terms") ? 0.3 : 0.7 }));

  const c = getPublicClient();
  if (!c) return statics;
  const [projects, studies, posts] = await Promise.all([
    c.from("projects").select("slug,updated_at").eq("status", "published"),
    c.from("case_studies").select("slug,updated_at").eq("status", "published"),
    c.from("blog_posts").select("slug,updated_at").eq("status", "published").lte("published_at", now.toISOString()),
  ]);
  const dyn = (rows: Row[] | null, prefix: string): MetadataRoute.Sitemap =>
    (rows ?? []).map((r) => ({ url: `${base}${prefix}/${r.slug}`, lastModified: new Date(r.updated_at), changeFrequency: "monthly", priority: 0.6 }));
  return [...statics, ...dyn(projects.data as Row[] | null, "/projects"), ...dyn(studies.data as Row[] | null, "/case-studies"), ...dyn(posts.data as Row[] | null, "/blog")];
}
