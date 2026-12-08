import { z } from "zod";

export const projectTypes = [
  "Landing Page", "Business Website", "Web Application", "WordPress / WooCommerce",
  "Product / MVP", "Blog Website", "Website Optimization", "Other",
] as const;

export const budgetRanges = ["Not sure yet", "Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+"] as const;

/** Shared by the browser form AND the server route: the server never trusts client validation. */
export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  projectType: z.enum(projectTypes, { errorMap: () => ({ message: "Please choose a project type." }) }),
  budgetRange: z.string().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(5000, "Please keep your message under 5,000 characters."),
  privacyConsent: z.literal(true, { errorMap: () => ({ message: "Please accept the privacy policy to continue." }) }),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot: must stay empty
});
export type ContactInput = z.infer<typeof contactSchema>;
