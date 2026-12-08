import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Uses the owner's uploaded SVG once it is in public/assets/branding.
 * Until then a plain text wordmark is shown. The logo is never redrawn or altered.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Waqar Ali, home" className="inline-flex items-center">
      {siteConfig.logoReady ? (
        <Image src="/assets/branding/waqar-ali-logo.svg" alt="Waqar Ali" width={180} height={48}
               priority className="h-10 w-auto" />
      ) : (
        <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-navy"}`}>
          WAQAR <span className="text-orange">ALI</span>
        </span>
      )}
    </Link>
  );
}
