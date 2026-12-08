import gsap from "gsap";
import { MASK_HIDDEN, MASK_SHOWN, motion } from "./gsap-config";
import { wordsReveal } from "./text-animation";

/** Hero signature motion: eyebrow -> headline words -> text -> CTAs, image mask, info card, then a gentle float. */
export function playHero(root: ParentNode) {
  const hero = root.querySelector<HTMLElement>("[data-hero-root]");
  if (!hero) return;
  const q = gsap.utils.selector(hero);
  const up = (y: number = motion.distance.sm) => ({ opacity: 0, y });
  const to = { opacity: 1, y: 0, duration: motion.duration.base, ease: motion.ease.out, clearProps: "transform" };

  const tl = gsap.timeline({ defaults: { ease: motion.ease.out } });
  tl.fromTo(q('[data-hero="eyebrow"]'), up(12), { ...to, duration: 0.5 })
    .add(wordsReveal(q("[data-word]")), "-=0.25")
    .fromTo(q('[data-hero="text"]'), up(), to, "-=0.45")
    .fromTo(q('[data-hero="cta"]'), up(), { ...to, stagger: 0.08 }, "-=0.45")
    .fromTo(q('[data-hero="image"]'), { clipPath: MASK_HIDDEN }, { clipPath: MASK_SHOWN, duration: motion.duration.slow + 0.1, ease: motion.ease.expo }, 0.15)
    .fromTo(q('[data-hero="accent"]'), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.5)
    .fromTo(q('[data-hero="card"]'), up(24), to, "-=0.5")
    .add(() => { // gentle idle motion starts only after the entrance has finished
      gsap.to(q('[data-hero="card"]'), { y: -8, duration: 3.2, ease: motion.ease.soft, yoyo: true, repeat: -1 });
      gsap.to(q('[data-hero="accent"]'), { y: -6, x: 4, duration: 5, ease: motion.ease.soft, yoyo: true, repeat: -1 });
    });
}
