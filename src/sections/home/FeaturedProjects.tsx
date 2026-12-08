import { Container } from "@/components/ui/Container";
import { EmptyState, Em, SectionHeading } from "@/components/shared/SectionHeading";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { getFeaturedProjects } from "@/lib/data/public";

export async function FeaturedProjects() {
  const projects = await getFeaturedProjects(4);
  return (
    <section aria-labelledby="projects-title" className="section-y">
      <Container>
        <SectionHeading id="projects-title" eyebrow="Selected work" title={<>Projects Built With <Em>Purpose.</Em></>}
          description="A selection of projects that reflect my approach to development and problem-solving."
          action={{ href: "/projects", label: "Explore All Projects" }} />
        <div className="mt-12">
          {projects.length ? (
            <ul data-motion="stagger" className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => <li key={p.id} data-motion-item className="flex"><div className="flex w-full"><ProjectCard project={p} /></div></li>)}
            </ul>
          ) : <EmptyState>Projects are being added. Please check back soon.</EmptyState>}
        </div>
      </Container>
    </section>
  );
}
