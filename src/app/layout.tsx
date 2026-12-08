import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";

const workSans = Work_Sans({ subsets: ["latin"], display: "swap", variable: "--font-work-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | ${siteConfig.title}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: siteConfig.name, url: siteConfig.url },
  twitter: { card: "summary_large_image" },
  // Uses the owner's uploaded favicon files; enabled by logoReady in site config (never a substitute graphic).
  ...(siteConfig.logoReady ? { icons: { icon: [{ url: "/assets/branding/waqar-ali-favicon.svg", type: "image/svg+xml" }, { url: "/assets/branding/waqar-ali-favicon.png" }] } } : {}),
};
export const viewport: Viewport = { themeColor: "#063A5D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={workSans.variable} suppressHydrationWarning>
      <head>
        {/* Static string (no user data). Enables initial hidden states only when motion is allowed; failsafe after 4s. */}
        <script dangerouslySetInnerHTML={{ __html: '(function(){try{var d=document.documentElement;if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion-ok");setTimeout(function(){if(!d.hasAttribute("data-motion-ready"))d.classList.remove("motion-ok")},4000)}}catch(e){}})();' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
