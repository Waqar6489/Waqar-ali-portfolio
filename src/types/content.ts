import type { TiptapNode } from "@/components/shared/RichText";

export type Profile = { full_name: string; title: string; available_for_work: boolean };

export type Project = {
  id: string; slug: string; title: string; short_description: string; category: string;
  cover_image_path: string | null; cover_image_alt: string | null;
  project_technologies: { name: string; display_order: number }[];
};

export type CaseStudy = {
  id: string; slug: string; title: string; introduction: string; industry: string | null;
  cover_image_path: string | null; cover_image_alt: string | null;
  challenge: string | null; solution: string | null; technologies: string[];
};

export type Service = { id: string; slug: string; title: string; description: string; icon: string };
export type Faq = { id: string; question: string; answer: string };

export type Certificate = {
  id: string; title: string; issuer: string; file_path: string | null; file_mime: string | null;
  issue_date: string | null; verification_url: string | null;
  signedUrl?: string | null; // added server-side for published image certificates
};

export type Testimonial = {
  id: string; client_name: string; position: string | null; company: string | null; feedback: string;
};

export type BlogPost = {
  id: string; slug: string; title: string; short_description: string;
  featured_image_path: string | null; featured_image_alt: string | null;
  published_at: string | null; reading_time_minutes: number | null;
  blog_categories: { name: string; slug?: string } | null;
};

export type ProjectDetails = {
  problem?: string; objectives?: string[]; responsibilities?: string[]; features?: string[];
  process?: string; technical_implementation?: string;
  challenges?: { challenge: string; solution: string }[]; results?: string; lessons?: string;
};
export type ProjectFull = Project & {
  full_description: TiptapNode | null; project_url: string | null; repository_url: string | null;
  my_role: string | null; details: ProjectDetails; seo_title: string | null; seo_description: string | null;
  project_gallery: { id: string; image_path: string; alt_text: string; caption: string | null; display_order: number }[];
};

export type CaseStudyDetails = {
  background?: string; business_context?: string; goals?: string[]; research_planning?: string; role?: string;
  technical_approach?: string; architecture?: string; key_decisions?: string[];
  challenges_solutions?: { challenge: string; solution: string }[]; outcomes?: string; lessons?: string;
};
export type CaseStudyFull = CaseStudy & {
  category: string | null; objective: string | null; outcome: string | null; content: TiptapNode | null;
  gallery: { path: string; alt: string; caption?: string }[]; details: CaseStudyDetails; project_id: string | null;
  seo_title: string | null; seo_description: string | null;
};

export type ServiceFull = Service & {
  details: { problem?: string; solution?: string; technologies?: string[] };
  service_features: { text: string; display_order: number }[];
};

export type BlogPostFull = BlogPost & {
  content: TiptapNode; category_id: string | null; author: string; seo_title: string | null; seo_description: string | null;
  blog_categories: { name: string; slug: string } | null;
  blog_post_tags: { blog_tags: { name: string; slug: string } | null }[];
};
