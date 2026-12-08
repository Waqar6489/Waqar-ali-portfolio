import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getPublicClient } from "@/lib/supabase/public";
import { getServiceClient } from "@/lib/supabase/admin";
import type {
  BlogPost, BlogPostFull, CaseStudy, CaseStudyFull, Certificate, Faq, Profile, Project, ProjectFull,
  Service, ServiceFull, Testimonial,
} from "@/types/content";

type Result = PromiseLike<{ data: unknown; error: { message: string } | null }>;

/** Runs a query; on missing env or any error, logs and returns the fallback so pages render an empty state. */
async function run<T>(q: (c: SupabaseClient) => Result, fallback: T): Promise<T> {
  const client = getPublicClient();
  if (!client) return fallback;
  const { data, error } = await q(client);
  if (error) { console.error("[supabase]", error.message); return fallback; }
  return (data as T | null) ?? fallback;
}

export const getProfile = () =>
  run<Profile | null>((c) => c.from("profiles").select("full_name,title,available_for_work").limit(1).maybeSingle(), null);

export const getFeaturedProjects = (limit = 4) =>
  run<Project[]>((c) => c.from("projects")
    .select("id,slug,title,short_description,category,cover_image_path,cover_image_alt,project_technologies(name,display_order)")
    .eq("status", "published").eq("featured", true).order("display_order").limit(limit), []);

export const getLatestCaseStudies = (limit = 2) =>
  run<CaseStudy[]>((c) => c.from("case_studies")
    .select("id,slug,title,introduction,industry,cover_image_path,cover_image_alt,challenge,solution,technologies")
    .eq("status", "published").order("display_order").limit(limit), []);

export const getServices = () =>
  run<Service[]>((c) => c.from("services").select("id,slug,title,description,icon")
    .eq("status", "published").order("display_order"), []);

export const getGlobalFaqs = () =>
  run<Faq[]>((c) => c.from("faqs").select("id,question,answer")
    .eq("status", "published").is("service_id", null).order("display_order"), []);

export const getTestimonials = () =>
  run<Testimonial[]>((c) => c.from("testimonials").select("id,client_name,position,company,feedback")
    .eq("status", "published").eq("approved", true).order("display_order"), []);

export const getLatestPosts = (limit = 3) =>
  run<BlogPost[]>((c) => c.from("blog_posts")
    .select("id,slug,title,short_description,featured_image_path,featured_image_alt,published_at,reading_time_minutes,blog_categories(name)")
    .eq("status", "published").lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false }).limit(limit), []);

/** Published certificates. Files live in a PRIVATE bucket, so image files get short-lived signed URLs. */
export async function getCertificates(limit?: number): Promise<Certificate[]> {
  const rows = await run<Certificate[]>((c) => {
    const q = c.from("certificates")
      .select("id,title,issuer,file_path,file_mime,issue_date,verification_url")
      .eq("status", "published").order("display_order");
    return limit ? q.limit(limit) : q;
  }, []);

  const imagePaths = rows.filter((r) => r.file_path && r.file_mime?.startsWith("image/")).map((r) => r.file_path as string);
  const svc = getServiceClient();
  if (!svc || imagePaths.length === 0) return rows;

  const { data } = await svc.storage.from("certificates").createSignedUrls(imagePaths, 3600);
  const byPath = new Map<string, string | null>(
    (data ?? []).map((d): [string, string | null] => [d.path ?? "", d.signedUrl])
  );

  return rows.map((r) => ({ ...r, signedUrl: r.file_path ? byPath.get(r.file_path) ?? null : null }));
}

// ---------- Full-content queries for list and detail pages ----------

const nowIso = () => new Date().toISOString();

export const getAllProjects = () =>
  run<Project[]>((c) => c.from("projects")
    .select("id,slug,title,short_description,category,cover_image_path,cover_image_alt,project_technologies(name,display_order)")
    .eq("status", "published").order("display_order"), []);

export const getProjectBySlug = (slug: string) =>
  run<ProjectFull | null>((c) => c.from("projects")
    .select("*,project_technologies(name,display_order),project_gallery(id,image_path,alt_text,caption,display_order)")
    .eq("status", "published").eq("slug", slug).maybeSingle(), null);

export const getRelatedProjects = (category: string, excludeId: string) =>
  run<Project[]>((c) => c.from("projects")
    .select("id,slug,title,short_description,category,cover_image_path,cover_image_alt,project_technologies(name,display_order)")
    .eq("status", "published").eq("category", category).neq("id", excludeId).order("display_order").limit(2), []);

export const getAllCaseStudies = () =>
  run<CaseStudy[]>((c) => c.from("case_studies")
    .select("id,slug,title,introduction,industry,cover_image_path,cover_image_alt,challenge,solution,technologies")
    .eq("status", "published").order("display_order"), []);

export const getCaseStudyBySlug = (slug: string) =>
  run<CaseStudyFull | null>((c) => c.from("case_studies").select("*").eq("status", "published").eq("slug", slug).maybeSingle(), null);

export const getCaseStudyForProject = (projectId: string) =>
  run<{ slug: string; title: string; introduction: string } | null>((c) => c.from("case_studies")
    .select("slug,title,introduction").eq("status", "published").eq("project_id", projectId).limit(1).maybeSingle(), null);

export const getProjectSummary = (id: string) =>
  run<{ slug: string; title: string } | null>((c) => c.from("projects")
    .select("slug,title").eq("status", "published").eq("id", id).maybeSingle(), null);

export const getServicesFull = () =>
  run<ServiceFull[]>((c) => c.from("services")
    .select("id,slug,title,description,icon,details,service_features(text,display_order)")
    .eq("status", "published").order("display_order"), []);

export const getAllPosts = () =>
  run<BlogPost[]>((c) => c.from("blog_posts")
    .select("id,slug,title,short_description,featured_image_path,featured_image_alt,published_at,reading_time_minutes,blog_categories(name,slug)")
    .eq("status", "published").lte("published_at", nowIso()).order("published_at", { ascending: false }), []);

export const getPostBySlug = (slug: string) =>
  run<BlogPostFull | null>((c) => c.from("blog_posts")
    .select("*,blog_categories(name,slug),blog_post_tags(blog_tags(name,slug))")
    .eq("status", "published").lte("published_at", nowIso()).eq("slug", slug).maybeSingle(), null);

export const getRelatedPosts = (categoryId: string | null, excludeId: string) =>
  categoryId
    ? run<BlogPost[]>((c) => c.from("blog_posts")
      .select("id,slug,title,short_description,featured_image_path,featured_image_alt,published_at,reading_time_minutes,blog_categories(name)")
      .eq("status", "published").lte("published_at", nowIso()).eq("category_id", categoryId).neq("id", excludeId)
      .order("published_at", { ascending: false }).limit(3), [])
    : Promise.resolve([] as BlogPost[]);
