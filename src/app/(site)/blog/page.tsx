import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState, Em } from "@/components/shared/SectionHeading";
import { BlogCard } from "@/components/cards/BlogCard";
import { getAllPosts } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: "Blog", path: "/blog",
  description: "Articles on Python, Django, React, Next.js, WordPress, APIs and software engineering." });

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const all = await getAllPosts();
  const key = (p: (typeof all)[number]) => p.blog_categories?.slug ?? p.blog_categories?.name;
  const cats = Array.from(new Map(all.flatMap((p) => (p.blog_categories ? [[key(p) as string, p.blog_categories.name] as const] : []))).entries());
  const posts = category ? all.filter((p) => key(p) === category) : all;
  const chip = (active: boolean) => `inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${active ? "border-navy bg-navy text-white" : "border-navy/25 text-navy hover:border-navy"}`;
  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Blog" }]} />} eyebrow="Blog"
        title={<>Exploring technology. <Em>Sharing what I learn.</Em></>} />
      <section className="section-y"><Container>
        {cats.length > 0 && (
          <nav aria-label="Categories" className="mb-8 flex flex-wrap gap-2">
            <Link href="/blog" className={chip(!category)} aria-current={!category ? "page" : undefined}>All</Link>
            {cats.map(([slug, name]) => <Link key={slug} href={`/blog?category=${slug}`} className={chip(category === slug)} aria-current={category === slug ? "page" : undefined}>{name}</Link>)}
          </nav>
        )}
        {posts.length ? <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <li key={p.id} className="flex"><div className="flex w-full"><BlogCard post={p} /></div></li>)}</ul>
          : <EmptyState>No articles published yet. Check back soon.</EmptyState>}
      </Container></section>
    </>
  );
}
