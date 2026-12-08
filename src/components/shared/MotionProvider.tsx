"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * The only client component that touches GSAP. Sections stay Server Components and just carry data-* hooks.
 * GSAP is code-split via dynamic import so it never blocks first paint. Re-runs on every route change with full cleanup.
 */
export function MotionProvider() {
  const pathname = usePathname();
  useEffect(() => {
    let cleanup: (() => void) | undefined; let cancelled = false;
    import("@/animations").then(({ initMotion }) => { if (!cancelled) cleanup = initMotion(); });
    return () => { cancelled = true; cleanup?.(); };
  }, [pathname]);
  return null;
}
