import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import type { BlogPost } from "@/types/content";
import { formatDate, publicMediaUrl } from "@/lib/utils/media";

export function BlogCard({ post }: { post: BlogPost }) {
  const img = publicMediaUrl("blog-images", post.featured_image_path);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card transition duration-300 hover:-translate-y-1">
      <div data-motion="mask" className="relative aspect-[16/9] overflow-hidden bg-navy">
        {img ? (
          <Image src={img} alt={post.featured_image_alt ?? ""} fill sizes="(min-width:1024px) 33vw, 100vw"
                 className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center"><Newspaper aria-hidden className="size-10 text-white/40" /></div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted">
          {post.blog_categories && <span className="text-label text-orange-600">{post.blog_categories.name}</span>}
          {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
          {post.reading_time_minutes && <span>{post.reading_time_minutes} min read</span>}
        </p>
        <h3 className="mt-3 text-xl font-bold text-navy">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-muted">{post.short_description}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-navy">
          Read Article <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
