export const siteConfig = {
  name: "Waqar Ali",
  title: "Software Engineer | Full-Stack Web Developer",
  description:
    "Software engineer building modern websites, web applications and practical digital solutions for businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://waqar-ali-portfolio-ten.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  github: "https://github.com/Waqar6489",
  linkedin: "https://www.linkedin.com/in/waqar-ali-software-engineer/",
  /** Flip to true once the real transparent SVG exists at public/assets/branding/waqar-ali-logo.svg */
  logoReady: false,
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
export const navLinksfooter = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerServices = [
   { href: "#landing-page-development", label: "Landing Page Development" },
  { href: "#website-development", label: "Website Development" },
  { href: "#web-application-development", label: "Web Application Development" },
  { href: "#wordpress-woocommerce-development", label: "WordPress & WooCommerce" },
  { href: "#product-mvp-development", label: "Product / MVP Development" },
] as const;
