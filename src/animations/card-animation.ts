import gsap from "gsap";
import { delayOf, MASK_HIDDEN, MASK_SHOWN, motion } from "./gsap-config";

/** Pattern 2: grouped stagger (cards, strips, lists). */
export function staggerGroups(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-motion="stagger"]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-motion-item]");
    if (!items.length) return;
    gsap.fromTo(items, { opacity: 0, y: motion.distance.sm + 4 }, {
      opacity: 1, y: 0, duration: motion.duration.base - 0.1, ease: motion.ease.out, stagger: motion.stagger, clearProps: "transform",
      scrollTrigger: { trigger: group, start: motion.start, once: true },
    });
  });
}

/** Pattern 3: directional mask wipe for images (editorial reveal). */
export function maskReveals(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-motion="mask"]').forEach((el) => {
    gsap.fromTo(el, { clipPath: MASK_HIDDEN }, {
      clipPath: MASK_SHOWN, duration: motion.duration.slow, ease: motion.ease.expo, delay: delayOf(el),
      scrollTrigger: { trigger: el, start: motion.start, once: true },
    });
  });
}
