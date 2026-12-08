import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Em } from "@/components/shared/SectionHeading";
import { ContactForm } from "@/sections/contact/ContactForm";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  path: "/contact",
  description:
    "Discuss a website, web application or development project with Waqar Ali.",
});

export default function ContactPage() {
  const row =
    "group flex min-h-12 items-center gap-3 font-medium text-navy transition-colors hover:text-orange-600";
  const iconBox =
    "flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy transition-colors group-hover:bg-orange group-hover:text-navy-900";
  const socialIcon =
    "inline-flex size-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-orange hover:bg-orange hover:text-navy-900";

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs items={[{ label: "Contact" }]} />}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about <Em>your project.</Em>
          </>
        }
        description="Tell me about your goals and requirements. I'll get back to you to discuss the next steps."
      />
      <section className="section-y">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside
            className="space-y-6 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8 lg:col-span-5"
            aria-label="Direct contact and location"
          >
            <div>
              <h2 className="text-2xl font-bold text-navy">
                Direct Contact &amp; Location
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Prefer a direct conversation? Reach out by phone, email, or social channels.
              </p>
            </div>

            {/* Direct Contact Details (Lucide icons only, no text labels) */}
            <ul className="space-y-3">
              <li>
                <a href="tel:+923186965159" aria-label="Phone" className={row}>
                  <span className={iconBox}>
                    <Phone aria-hidden className="size-4" />
                  </span>
                  <span>03186965159</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:waqarali6489@gmail.com"
                  aria-label="Email"
                  className={row}
                >
                  <span className={iconBox}>
                    <Mail aria-hidden className="size-4" />
                  </span>
                  <span className="break-all">waqarali6489@gmail.com</span>
                </a>
              </li>

              <li className="flex min-h-12 items-center gap-3 font-medium text-navy">
                <span aria-label="Location" className={iconBox}>
                  <MapPin aria-hidden className="size-4" />
                </span>
                <span>Faisalabad, Pakistan</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="border-t border-navy/10 pt-5">
              <ul className="flex flex-wrap gap-3">
                <li>
                  <a
                    aria-label="LinkedIn (opens in a new tab)"
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialIcon}
                  >
                    <Linkedin aria-hidden className="size-5" />
                  </a>
                </li>
                <li>
                  <a
                    aria-label="GitHub (opens in a new tab)"
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialIcon}
                  >
                    <Github aria-hidden className="size-5" />
                  </a>
                </li>
                <li>
                  <a
                    aria-label="Email"
                    href="mailto:waqarali6489@gmail.com"
                    className={socialIcon}
                  >
                    <Mail aria-hidden className="size-5" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Responsive Map of Faisalabad Below Social Icons */}
            <div className="overflow-hidden rounded-xl border border-navy/10">
              <iframe
                title="Map showing Faisalabad, Pakistan"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217898.05622262493!2d73.08930095!3d31.423571499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392242a895a55ca9%3A0xdec58f88932671c6!2sFaisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1796725894540!5m2!1sen!2s"
                className="h-56 w-full border-0 sm:h-64"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
