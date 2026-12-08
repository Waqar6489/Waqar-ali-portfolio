import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false, nocache: true } };
export const dynamic = "force-dynamic";

export default function CmsRoot({ children }: { children: React.ReactNode }) { return children; }
