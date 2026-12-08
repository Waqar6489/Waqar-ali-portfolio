import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import "@/styles/globals.css";
import { siteConfig } from "@/config/site";

const workSans = Work_Sans({ subsets: ["latin"], display: "swap", variable: "--font-work-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: [
      {
        url: "/assets/favicon/favicon-1254x1254.png",
        width: 1254,
        height: 1254,
        alt: `${siteConfig.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: ["/assets/favicon/favicon-1254x1254.png"],
  },
  icons: {
    icon: [
      { url: "/assets/favicon/favicon.ico", sizes: "48x48" },
      { url: "/assets/favicon/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/assets/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/assets/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon/favicon-1254x1254.png", sizes: "1254x1254", type: "image/png" },
    ],
    shortcut: "/assets/favicon/favicon.ico",
    apple: [
      { url: "/assets/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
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
