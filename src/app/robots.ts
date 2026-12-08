import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// The private dashboard is deliberately NOT listed here (that would reveal its URL). It is protected by
// authentication and sends "X-Robots-Tag: noindex, nofollow" on every response instead.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: `${siteConfig.url.replace(/\/$/, "")}/sitemap.xml` };
}
