import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost-light";

const styles: Record<Variant, string> = {
  primary: "bg-orange text-navy-900 hover:bg-gold shadow-card",
  secondary: "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "ghost-light": "border border-white/40 text-white hover:bg-white hover:text-navy",
};

export function ButtonLink({ href, variant = "primary", arrow = true, className, children }: {
  href: string; variant?: Variant; arrow?: boolean; className?: string; children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200",
        styles[variant], className,
      )}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />}
    </Link>
  );
}
