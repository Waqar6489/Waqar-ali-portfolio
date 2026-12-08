import Image from "next/image";

export type GalleryItem = { src: string; alt: string; caption?: string | null };

export function ImageGallery({ items }: { items: GalleryItem[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {items.map((it) => (
        <li key={it.src}>
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-navy/10 bg-surface">
              <Image src={it.src} alt={it.alt} fill sizes="(min-width:640px) 45vw, 100vw" className="object-cover" />
            </div>
            {it.caption && <figcaption className="mt-2 text-sm text-muted">{it.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
