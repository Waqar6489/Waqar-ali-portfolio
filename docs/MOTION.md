# Motion language: "Ocean-to-Orange"

Every timing and easing curve lives in `src/animations/gsap-config.ts`. Only four patterns exist.

| Pattern | Hook | Why it exists |
|---|---|---|
| Reveal (fade + rise) | `data-motion="reveal"` | Gives headings and copy a reading order; each element triggers on its own. |
| Stagger | `data-motion="stagger"` + `data-motion-item` | Groups of similar things (cards, strips) arrive as a set, which shows they belong together (Gestalt: similarity/proximity). |
| Mask wipe | `data-motion="mask"` | Images are "drawn in" left to right, like a layout being built (navy = structure). Used for hero, about, project and case-study images. |
| Scrub | `data-timeline` | The process line fills as you scroll, showing progress through the six steps. |

Hero: eyebrow -> headline words -> copy -> CTAs, image mask, info card; afterwards a slow float (card/accents) only.
Case studies: cover wipes in first, text follows 0.25 s later (narrative order).
Contact CTA: two geometric accents drift slowly, only while on screen. Heading and button are never animated continuously.

## Safeguards
- Reduced motion: no GSAP animation runs and nothing is hidden. Content is immediately readable.
- Hidden initial states exist only if JS is running and motion is allowed (`html.motion-ok`); a 4 s failsafe removes them.
- Opacity, transform and clip-path only: no layout shift.
- GSAP is code-split (dynamic import) and only `MotionProvider` is a client component. Sections stay Server Components.
- `gsap.matchMedia()` owns setup and cleanup, so route changes and breakpoint changes never leave duplicate ScrollTriggers.
- FAQ height and testimonial change use CSS transitions (shortened globally under reduced motion).
