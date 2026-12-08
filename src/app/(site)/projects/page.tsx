import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState, Em } from "@/components/shared/SectionHeading";
import { ProjectsBrowser } from "@/sections/ProjectsBrowser";
import { ContactCta } from "@/sections/home/ContactCta";
import { getAllProjects } from "@/lib/data/public";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 600;
export const metadata = buildMetadata({ title: "Projects", path: "/projects",
  description: "Selected web development projects: WordPress, full-stack, and AI applications." });

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  return (
    <>
      <PageHero breadcrumbs={<Breadcrumbs items={[{ label: "Projects" }]} />} eyebrow="Projects"
        title={<>Projects built <Em>with purpose.</Em></>} description="Search and filter selected work across WordPress, full-stack development and AI applications." />
      <section className="section-y"><Container>
        {projects.length ? <ProjectsBrowser projects={projects} /> : <EmptyState>Projects are being added. Please check back soon.</EmptyState>}
      </Container></section>
      <ContactCta />
    </>
  );
}
