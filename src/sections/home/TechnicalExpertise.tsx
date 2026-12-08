import { Monitor, Server, ShoppingCart, Database, Rocket, LayoutTemplate} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Em, SectionHeading } from "@/components/shared/SectionHeading";

// Listed as skill categories only: no percentages or progress bars.
const groups = [
  { icon: Monitor, title: "Frontend", skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { icon: Server, title: "Backend", skills: ["Python", "Django", "Flask","FastAPI","Next.js", "REST APIs"] },
  { icon: LayoutTemplate, title: "CMS", skills: ["WordPress","Elementor", "Divi","Gutenberg","Custom plugin"] },
  {icon: ShoppingCart, title: "E-commerce", skills: ["WooCommerce", "Shopify", "Elementor"] },
  { icon: Database, title: "Database", skills: ["MySQL", "PostgreSQL","Oracle Apex","MongoDB" ,"Supabase"] },
  { icon: Rocket, title: "Tools & Development", skills: ["Git", "GitHub", "VS Code", "Hostinger","Vercel","Cloudflare","Pythonanywhere"] },
];

export function TechnicalExpertise() {
  return (
    <section aria-labelledby="expertise-title" className="section-y bg-surface">
      <Container>
        <SectionHeading id="expertise-title" eyebrow="What I bring to the table"
          title={<>Technology Meets Practical <Em>Problem-Solving.</Em></>} />
        <ul data-motion="stagger" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ icon: Icon, title, skills }) => (
            <li key={title} data-motion-item className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-brand-blue">
              <Icon aria-hidden className="size-8 text-navy" />
              <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.map((s) => <li key={s} className="rounded-full bg-surface px-3 py-1 text-sm font-medium text-navy">{s}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
