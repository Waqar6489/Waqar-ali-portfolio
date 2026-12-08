import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
          {all.map((it, i) => (
            <li key={it.label} className="flex items-center gap-1">
              {it.href && i < all.length - 1 ? <Link href={it.href} className="hover:text-navy">{it.label}</Link>
                : <span aria-current="page" className="font-medium text-navy">{it.label}</span>}
              {i < all.length - 1 && <ChevronRight aria-hidden className="size-4" />}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label,
          ...(it.href ? { item: `${siteConfig.url}${it.href}` } : {}) })),
      }} />
    </>
  );
}
