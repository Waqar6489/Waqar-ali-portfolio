import { getProfile } from "@/lib/data/public";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteConfig } from "@/config/site";
import { Hero } from "@/sections/home/Hero";
import { CredibilityStrip } from "@/sections/home/CredibilityStrip";
import { AboutPreview } from "@/sections/home/AboutPreview";
import { TechnicalExpertise } from "@/sections/home/TechnicalExpertise";
import { FeaturedProjects } from "@/sections/home/FeaturedProjects";
import { CaseStudiesPreview } from "@/sections/home/CaseStudiesPreview";
import { ServicesPreview } from "@/sections/home/ServicesPreview";
import { ProcessTimeline } from "@/sections/home/ProcessTimeline";
import { CertificatesPreview } from "@/sections/home/CertificatesPreview";
import { Testimonials } from "@/sections/home/Testimonials";
import { FaqSection } from "@/sections/home/FaqSection";
import { BlogPreview } from "@/sections/home/BlogPreview";
import { ContactCta } from "@/sections/home/ContactCta";

export const revalidate = 600; // ISR: published content refreshes at most every 10 minutes

export default async function HomePage() {
  const profile = await getProfile();
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: siteConfig.name, description: siteConfig.description },
          { "@type": "Person", "@id": `${siteConfig.url}/#person`, name: siteConfig.name, jobTitle: "Software Engineer", url: siteConfig.url,
            image: `${siteConfig.url}/assets/images/waqar-portrait.jpg`, sameAs: [siteConfig.github, siteConfig.linkedin],
            alumniOf: { "@type": "CollegeOrUniversity", name: "Riphah International University" } },
        ],
      }} />
      <Hero available={profile?.available_for_work ?? false} />
      <CredibilityStrip />
      <AboutPreview />
      <TechnicalExpertise />
      <FeaturedProjects />
      <CaseStudiesPreview />
      <ServicesPreview />
      <ProcessTimeline />
      <CertificatesPreview />
      <Testimonials />
      <FaqSection />
      <BlogPreview />
      <ContactCta />
    </>
  );
}
