/** About-page content that is stable personal background (not CMS-managed). Only facts supplied by the owner. */
export const education = {
  degree: "BS Software Engineering", school: "Riphah International University, Faisalabad", years: "2022–2026",
};

export const background = [
  { type: "Internship", title: "Soft Tech Digital Group", note: "Internship. Related work: a company website built with React and Django, including backend APIs and administrative functionality." },
  { type: "Internship", title: "GAO Tek Inc. (remote)", note: "Remote WordPress and web development internship (three-month program; certificates issued December 2025)." },
  { type: "Projects", title: "Project and freelance development work", note: "WordPress and WooCommerce websites, a custom plugin, and Python-based applications. See the Projects page for details." },
] as const;

export const philosophy = [
  { title: "Understand first", text: "Good software starts with understanding the problem, the audience and the business goal." },
  { title: "Keep it practical", text: "I prefer clear, maintainable solutions that fit the need over unnecessary complexity." },
  { title: "Be honest about scope", text: "I explain what is realistic, and I say so when something is outside my current strengths." },
  { title: "Keep learning", text: "I keep improving my skills in modern frameworks, backend development and good engineering practice." },
] as const;

export const interests = ["Python and Django", "React and Next.js", "Backend and API development", "WordPress and WooCommerce", "AI and automation", "Software engineering practices"] as const;
