"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Award, ExternalLink, X } from "lucide-react";
import type { Certificate } from "@/types/content";

const fmt = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)) : "";

/** Gallery + native <dialog> detail view (focus trap and Escape handled by the browser). */
export function CertificateGallery({ items }: { items: Certificate[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Certificate | null>(null);
  const open = (c: Certificate) => { setActive(c); ref.current?.showModal(); };

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => open(c)}
              className="group w-full overflow-hidden rounded-2xl border border-navy/10 bg-white text-left shadow-card transition duration-300 hover:-translate-y-1 hover:border-orange">
              <div className="relative aspect-[4/3] bg-surface">
                {c.signedUrl ? <Image src={c.signedUrl} alt="" fill unoptimized sizes="(min-width:1024px) 30vw, 100vw" className="object-contain" />
                  : <div className="flex h-full items-center justify-center"><Award aria-hidden className="size-12 text-navy/30" /></div>}
              </div>
              <div className="p-5">
                <h3 className="font-bold text-navy">{c.title}</h3>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                <p className="mt-3 text-sm font-semibold text-orange-600">View details<span className="sr-only">: {c.title}</span></p>
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={ref} onClose={() => setActive(null)} aria-labelledby="cert-title"
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
        className="m-auto w-[min(92vw,56rem)] rounded-2xl p-0 backdrop:bg-navy-900/70">
        {active && (
          <div className="relative p-6 sm:p-8">
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close"
              className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full hover:bg-surface"><X aria-hidden className="size-5" /></button>
            <h3 id="cert-title" className="pr-12 text-2xl font-bold text-navy">{active.title}</h3>
            <p className="mt-1 text-muted">{active.issuer}{active.issue_date ? ` · ${fmt(active.issue_date)}` : ""}</p>
            {active.signedUrl && (
              <div className="relative mt-5 aspect-[4/3] bg-surface">
                <Image src={active.signedUrl} alt={`Certificate: ${active.title}, ${active.issuer}`} fill unoptimized sizes="56rem" className="object-contain" />
              </div>
            )}
            {active.verification_url && (
              <a href={active.verification_url} target="_blank" rel="noopener noreferrer"
                 className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-orange-600">Verify credential <ExternalLink aria-hidden className="size-4" /></a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
