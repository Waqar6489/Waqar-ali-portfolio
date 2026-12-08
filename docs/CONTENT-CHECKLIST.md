# What to upload, where, and what is still unconfirmed

## 1. Files that go in the repository (before you deploy)
| Item | Put it here | Then |
|---|---|---|
| Logo (transparent SVG + PNG, horizontal) | `public/assets/branding/waqar-ali-logo.svg` and `.png` | In `src/config/site.ts` set `logoReady: true`. In `src/components/ui/Logo.tsx` set the Image `width`/`height` to the logo's real proportions so it is never stretched. |
| Favicon (SVG + PNG) | `public/assets/branding/waqar-ali-favicon.svg` and `.png` | Switches on automatically with `logoReady: true`. |
| Portrait | Already at `public/assets/images/waqar-portrait.jpg` | Optional: a transparent PNG cut-out looks better in the hero. If you change the file name, update `src/sections/home/Hero.tsx` and the structured data in `src/app/(site)/page.tsx`. |
| Workspace photo (optional) | `public/assets/images/` | Replace the decorative panel in `src/sections/home/AboutPreview.tsx` with a `next/image`. |

Do not edit, recolour, crop or add a background to the logo files.

## 2. Content you add in the dashboard (after you deploy)
| Content | Where | Notes |
|---|---|---|
| Project cover images and screenshots | Projects > edit | Alt text is required for every image. JPG/PNG/WebP, max 5 MB. |
| Project details (problem, role, features, challenges) | Projects > edit | Only verified facts. Leave "Results" empty unless you can prove the outcome. |
| Certificate images | Certificates > edit | **Black out personal ID numbers first** (PFTP and OEC/ICMPD certificates show one). Those two are seeded as drafts. Stored privately. |
| Case studies | Case Studies > new | Link each to its project. Use the content blocks for Challenge/Solution/etc. Statistics must be verified. |
| Blog posts | Blog Posts > new | Add a featured image with alt text. Save draft, preview, then publish. |
| Testimonials | Testimonials > new | Only real feedback with the client's permission. Tick "approved" AND publish. |
| Availability badge, public email, links | Profile / Site settings | The badge stays hidden until you switch it on. |

## 3. Facts only you can confirm
1. **"24/7"**: do you mean you are available around the clock, or that you reply within 24 hours? Decide before turning on "Available for opportunities".
2. **Soft Tech Digital Group and GAO Tek**: what exactly was your role and what did you build? The About page (`src/config/about.ts`) has careful placeholder wording.
3. **Qoutify**: "real estate estimation platform" (your brief) or "AI-assisted construction cost estimation" (your graphic)? Is the AI feature real, and what did you build? The seeded text says only "cost estimation platform built with WordPress, Elementor and WooCommerce, extended with custom plugin development".
4. **XPS Xpress epoxy-flooring screenshot**: is it a client site you worked on? What was your part? It has not been used anywhere.
5. **Legal pages**: have the privacy policy and terms reviewed by someone qualified for your situation and country before relying on them.

## 4. Accuracy rules the site follows (keep following them)
- No invented statistics, years of experience, client counts, ratings or testimonials.
- No certificates you did not earn; no outcomes you cannot show.
- Describe internship, personal and client work separately and honestly.
- Do not overstate JavaScript, PHP, TypeScript or UI/UX ability.
