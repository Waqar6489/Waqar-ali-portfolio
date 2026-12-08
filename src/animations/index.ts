import { registerGsap } from "./gsap-config";
import { playNavEntrance } from "./page-entrance";
import { playHero } from "./hero-animation";
import { driftAccents, revealElements } from "./reveal-animation";
import { maskReveals, staggerGroups } from "./card-animation";
import { timelines } from "./timeline-animation";

const NO_PREF = "(prefers-reduced-motion: no-preference)";
let navPlayed = false;

/**
 * Wires every animation for the current page. Returns a cleanup function that reverts all tweens and ScrollTriggers
 * (so route changes never leave duplicate triggers). Loaded via dynamic import from MotionProvider.
 */
export function initMotion(): () => void {
  const { gsap, ScrollTrigger } = registerGsap();
  const html = document.documentElement;
  html.setAttribute("data-motion-ready", "");
  const mm = gsap.matchMedia();

  // Reduced motion: no movement at all; content is simply visible immediately.
  mm.add("(prefers-reduced-motion: reduce)", () => { html.classList.remove("motion-ok"); });

  mm.add({ wide: `${NO_PREF} and (min-width: 1280px)`, narrow: `${NO_PREF} and (max-width: 1279px)` }, (ctx) => {
    html.classList.add("motion-ok");
    const isWide = Boolean(ctx.conditions?.wide);
    if (!navPlayed) { navPlayed = true; playNavEntrance(); } else {
      gsap.set("[data-nav-item]", { opacity: 1 }); // already revealed on a previous page
    }
    playHero(document);
    revealElements(document);
    staggerGroups(document);
    maskReveals(document);
    timelines(document, isWide);
    driftAccents(document);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  return () => mm.revert();
}
