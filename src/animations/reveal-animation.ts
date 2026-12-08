import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { delayOf, motion } from "./gsap-config";

/** Pattern 1: fade + rise. Each [data-motion="reveal"] element animates on its own trigger (no big-block movement). */
export function revealElements(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-motion="reveal"]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: motion.distance.md }, {
      opacity: 1, y: 0, duration: motion.duration.base, ease: motion.ease.out, delay: delayOf(el), clearProps: "transform",
      scrollTrigger: { trigger: el, start: motion.start, once: true },
    });
  });
}

/** Slow, small drift on decorative geometric accents. Plays only while on screen. */
export function driftAccents(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-motion="drift"]').forEach((el, i) => {
    const t = gsap.to(el, { x: i % 2 ? -14 : 14, y: i % 2 ? 10 : -10, duration: 7 + i, ease: motion.ease.soft, yoyo: true, repeat: -1, paused: true });
    ScrollTrigger.create({ trigger: el, onToggle: (self) => (self.isActive ? t.play() : t.pause()) });
  });
}
