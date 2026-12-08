import gsap from "gsap";
import { motion } from "./gsap-config";

/** Headline word reveal. Words are real <span data-word> elements rendered by React (see SplitWords), so no DOM is rewritten. */
export function wordsReveal(words: ArrayLike<Element>, position?: number | string) {
  const tl = gsap.timeline();
  tl.fromTo(words, { opacity: 0, yPercent: 100 }, {
    opacity: 1, yPercent: 0, duration: motion.duration.base + 0.1, ease: motion.ease.out, stagger: 0.06, clearProps: "transform",
  }, position);
  return tl;
}
