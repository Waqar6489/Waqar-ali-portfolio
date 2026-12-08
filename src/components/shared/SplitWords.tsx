import { Fragment } from "react";

/** Renders text as individually animatable words (React-managed, so GSAP never rewrites the DOM). */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]"><span data-word className="inline-block">{w}</span></span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}
