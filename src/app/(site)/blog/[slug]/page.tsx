import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { RichText, getToc } from "@/components/shared/RichText";
import { TableOfContents } from "@/components/shared/TableOfContents";
import { BlogCard } from "@/components/cards/BlogCard";
import { ContactCta } from "@/sections/home/ContactCta";
import { getPostBySlug, getRelatedPosts } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatDate, publicMediaUrl } from "@/lib/utils/media";
import { siteConfig } from "@/config/site";

export const revalidate = 600;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPostBySlug((await params).slug);
  if (!p) return { title: "Article not found", robots: { index: false } };
  return buildMetadata({ title: p.seo_title ?? p.title, description: p.seo_description ?? p.short_description,
    path: `/blog/${p.slug}`, type: "article", image: publicMediaUrl("blog-images", p.featured_image_path) });
}

export default async function BlogPostPage({ params }: Props) {
  const p = await getPostBySlug((await params).slug);
  if (!p) notFound();
  const related = await getRelatedPosts(p.category_id, p.id);
  const img = publicMediaUrl("blog-images", p.featured_image_path);
  const url = `${siteConfig.url}/blog/${p.slug}`;
  const enc = encodeURIComponent;
  const tags = p.blog_post_tags.flatMap((t) => (t.blog_tags ? [t.blog_tags.name] : []));
  const share = "inline-flex min-h-11 items-center rounded-full border border-navy/25 px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white";

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.short_description,
        datePublished: p.published_at, author: { "@type": "Person", name: p.author }, mainEntityOfPage: url, ...(img ? { image: img } : {}) }} />
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: p.title }]} />}
        eyebrow={p.blog_categories?.name} title={p.title} description={p.short_description}>
        <p className="mt-5 text-sm text-muted">By {p.author}{p.published_at && <> · <time dateTime={p.published_at}>{formatDate(p.published_at)}</time></>}{p.reading_time_minutes && <> · {p.reading_time_minutes} min read</>}</p>
      </PageHero>
      <section className="section-y"><Container className="grid gap-12 lg:grid-cols-12">
        <article className="lg:col-span-8">
          {img && <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-navy"><Image src={img} alt={p.featured_image_alt ?? ""} fill priority sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" /></div>}
          <RichText doc={p.content} />
          {tags.length > 0 && <ul aria-label="Tags" className="mt-10 flex flex-wrap gap-2">{tags.map((t) => <li key={t} className="rounded-full bg-surface px-3 py-1 text-sm text-navy">#{t}</li>)}</ul>}
        </article>
        <aside className="space-y-6 lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-6">
            <TableOfContents items={getToc(p.content)} />
            <div><p className="text-label text-navy">Share</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a className={share} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>LinkedIn</a>
                <a className={share} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(p.title)}`}>X</a>
                <a className={share} href={`mailto:?subject=${enc(p.title)}&body=${enc(url)}`}>Email</a>
              </div></div>
          </div>
        </aside>
      </Container></section>
      {related.length > 0 && (
        <section aria-labelledby="related" className="section-y bg-surface"><Container>
          <h2 id="related" className="text-section text-navy">Related articles</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">{related.map((r) => <li key={r.id} className="flex"><div className="flex w-full"><BlogCard post={r} /></div></li>)}</ul>
        </Container></section>
      )}
      <ContactCta />
    </>
  );
}
