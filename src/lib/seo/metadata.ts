import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function buildMetadata({ title, description, path, image, type = "website" }: {
  title: string; description: string; path: string; image?: string | null; type?: "website" | "article";
}): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: siteConfig.name, ...(image ? { images: [image] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}
