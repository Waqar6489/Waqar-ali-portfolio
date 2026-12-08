import { GraduationCap, Globe, Server, Handshake } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { icon: GraduationCap, label: "Software Engineering Education" },
  { icon: Globe, label: "Web Development" },
  { icon: Server, label: "Backend & API Development" },
  { icon: Handshake, label: "Business-Focused Solutions" },
];

export function CredibilityStrip() {
  return (
    <section aria-label="Professional strengths" className="border-y border-navy/10 bg-white">
      <Container>
        <ul data-motion="stagger" className="grid grid-cols-2 divide-navy/10 lg:grid-cols-4 lg:divide-x">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} data-motion-item className="flex items-center gap-3 px-4 py-6 lg:justify-center">
              <Icon aria-hidden className="size-7 shrink-0 text-navy" />
              <span className="text-sm font-semibold text-navy sm:text-base">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
