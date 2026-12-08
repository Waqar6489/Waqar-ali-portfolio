import gsap from "gsap";
import { motion } from "./gsap-config";

/** Pattern 4: scroll-scrubbed progress line + independent step reveals. Content stays readable without it. */
export function timelines(root: ParentNode, isWide: boolean) {
  root.querySelectorAll<HTMLElement>("[data-timeline]").forEach((tl) => {
    const line = tl.querySelector<HTMLElement>("[data-timeline-line]");
    if (line) {
      gsap.fromTo(line, isWide ? { opacity: 1, scaleX: 0, transformOrigin: "left center" } : { opacity: 1, scaleY: 0, transformOrigin: "center top" },
        { ...(isWide ? { scaleX: 1 } : { scaleY: 1 }), ease: "none",
          scrollTrigger: { trigger: tl, start: "top 70%", end: "bottom 65%", scrub: 0.6 } });
    }
    tl.querySelectorAll<HTMLElement>("[data-timeline-step]").forEach((step) => {
      gsap.fromTo(step, { opacity: 0, y: motion.distance.sm }, {
        opacity: 1, y: 0, duration: motion.duration.base, ease: motion.ease.out, clearProps: "transform",
        scrollTrigger: { trigger: step, start: "top 88%", once: true },
      });
    });
  });
}
