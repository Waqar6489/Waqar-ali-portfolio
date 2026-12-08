import { Container } from "@/components/ui/Container";
import { EmptyState, Em, SectionHeading } from "@/components/shared/SectionHeading";
import { BlogCard } from "@/components/cards/BlogCard";
import { getLatestPosts } from "@/lib/data/public";

export async function BlogPreview() {
  const posts = await getLatestPosts(3);
  return (
    <section aria-labelledby="blog-title" className="section-y">
      <Container>
        <SectionHeading id="blog-title" eyebrow="Thoughts & knowledge"
          title={<>Exploring Technology. <Em>Sharing What I Learn.</Em></>}
          action={{ href: "/blog", label: "Explore All Articles" }} />
        <div className="mt-12">
          {posts.length ? (
            <ul data-motion="stagger" className="grid gap-6 md:grid-cols-3">{posts.map((p) => <li key={p.id} data-motion-item className="flex"><div className="flex w-full"><BlogCard post={p} /></div></li>)}</ul>
          ) : <EmptyState>Articles are on the way. Check back soon.</EmptyState>}
        </div>
      </Container>
    </section>
  );
}
