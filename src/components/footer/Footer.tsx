import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { navLinksfooter, footerServices, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const linkCls = "text-sm text-white/75 transition-colors hover:text-orange";
const iconCls = "inline-flex size-11 items-center justify-center rounded-full border border-white/25 hover:border-orange hover:text-orange";
const connectIconCls = "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-gold transition-colors group-hover:border-orange group-hover:text-orange";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div aria-hidden className="h-1 bg-brand-gradient" />
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div data-motion="reveal" className="max-w-xs">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Software engineer building thoughtful digital solutions through technology and creativity.
          </p>
          <ul className="mt-4 flex gap-3">
            <li><a aria-label="LinkedIn (opens in a new tab)" href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className={iconCls}><Linkedin aria-hidden className="size-5" /></a></li>
            <li><a aria-label="GitHub (opens in a new tab)" href={siteConfig.github} target="_blank" rel="noopener noreferrer" className={iconCls}><Github aria-hidden className="size-5" /></a></li>
            {siteConfig.email && (
              <li><a aria-label="Email" href={`mailto:${siteConfig.email}`} className={iconCls}><Mail aria-hidden className="size-5" /></a></li>
            )}
          </ul>
        </div>

        <nav aria-label="Quick links" data-motion="reveal" data-delay="0.08">
          <h2 className="text-label text-gold">Quick Links</h2>
          <ul className="mt-4 space-y-3">
            {navLinksfooter.map((l) => <li key={l.href}><Link className={linkCls} href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Services" data-motion="reveal" data-delay="0.16">
          <h2 className="text-label text-gold">Services</h2>
          <ul className="mt-4 space-y-3">
            {footerServices.map((s) => <li key={s.href}><Link className={linkCls} href={s.href}>{s.label}</Link></li>)}
          </ul>
        </nav>

        <div data-motion="reveal" data-delay="0.24">
          <h2 className="text-label text-gold">Connect</h2>
          <ul className="mt-4 space-y-3.5">
            <li>
              <a
                href="tel:+923186965159"
                aria-label="Phone"
                className="group inline-flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-orange"
              >
                <span className={connectIconCls}>
                  <Phone aria-hidden className="size-4" />
                </span>
                <span>03186965159</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:waqarali6489@gmail.com"
                aria-label="Email"
                className="group inline-flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-orange"
              >
                <span className={connectIconCls}>
                  <Mail aria-hidden className="size-4" />
                </span>
                <span className="break-all">waqarali6489@gmail.com</span>
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/75">
              <span
                aria-label="Location"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-gold"
              >
                <MapPin aria-hidden className="size-4" />
              </span>
              <span>Faisalabad, Pakistan</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-start justify-between gap-3 py-6 text-sm text-white/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Waqar Ali. All rights reserved.</p>
          <p className="flex gap-4">
            <Link className="hover:text-orange" href="/privacy-policy">Privacy Policy</Link>
            <Link className="hover:text-orange" href="/terms-of-service">Terms of Service</Link>
          </p>
        </Container>
      </div>
    </footer>
  );
}
