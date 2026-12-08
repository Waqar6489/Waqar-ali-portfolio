import gsap from "gsap";
import { motion } from "./gsap-config";

/** Restrained entrance for the persistent chrome (logo + nav). Runs once per visit; never blocks interaction. */
export function playNavEntrance() {
  const items = document.querySelectorAll<HTMLElement>("[data-nav-item]");
  if (!items.length) return null;
  return gsap.fromTo(items, { opacity: 0, y: -8 }, {
    opacity: 1, y: 0, duration: 0.5, ease: motion.ease.out, stagger: 0.05, clearProps: "transform",
  });
}
