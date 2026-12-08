import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * "Ocean-to-Orange Motion Language": one place for every timing and easing curve.
 *  - Orange = ideas/action  -> things that arrive with intent (CTAs, headline words)
 *  - Navy   = structure     -> mask reveals that "draw" content in, left to right, like a layout being drawn
 *  - Aqua   = clarity       -> calm, unhurried easing; nothing bounces or overshoots
 * Only four patterns exist: reveal (fade+rise), stagger (grouped reveal), mask (directional wipe), scrub (timeline progress).
 */
export const motion = {
  duration: { fast: 0.35, base: 0.7, slow: 1.1 },
  ease: { out: "power3.out", expo: "expo.out", soft: "sine.inOut" },
  distance: { sm: 16, md: 28 },
  stagger: 0.08,
  start: "top 85%",
} as const;

let registered = false;
export function registerGsap() {
  if (!registered && typeof window !== "undefined") { gsap.registerPlugin(ScrollTrigger); registered = true; }
  return { gsap, ScrollTrigger };
}

export const MASK_HIDDEN = "inset(0% 100% 0% 0%)";
export const MASK_SHOWN = "inset(0% 0% 0% 0%)";
export const delayOf = (el: HTMLElement) => Number(el.dataset.delay ?? 0) || 0;
