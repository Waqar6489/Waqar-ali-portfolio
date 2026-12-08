"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/types/content";

type TestimonialRecord = Testimonial & Record<string, unknown>;

function resolveClientImage(item: TestimonialRecord): string | null {
  const candidates = [
    item.client_image,
    item.client_image_url,
    item.image,
    item.image_url,
    item.avatar_url,
    item.avatar,
    item.photo,
    item.photo_url,
    item.client_photo,
  ];
  for (const val of candidates) {
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return null;
}

function resolveProjectLabel(item: TestimonialRecord): string | null {
  const candidates = [
    item.related_project,
    item.project_title,
    item.project_name,
  ];
  for (const val of candidates) {
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return null;
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  // 1 inline card on mobile/tablet, 3 inline cards on desktop (lg+)
  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(window.innerWidth >= 1024 ? 3 : 1);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const total = items.length;
  const shouldAutoPlay =
    total > 0 &&
    ((visibleCount === 1 && total > 1) || (visibleCount === 3 && total > 3));

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-advance every 4.5s (pauses on hover, focus, or touch)
  useEffect(() => {
    if (!shouldAutoPlay || isPaused) return;
    const timer = window.setInterval(next, 4500);
    return () => window.clearInterval(timer);
  }, [shouldAutoPlay, isPaused, next]);

  if (!total) return null;

  const displayCount = Math.min(visibleCount, total);
  const visibleSlides: {
    item: TestimonialRecord;
    itemIndex: number;
    isFeatured: boolean;
  }[] = [];

  for (let offset = 0; offset < displayCount; offset += 1) {
    const itemIndex = (activeIndex + offset) % total;
    const rawItem = items[itemIndex];
    if (rawItem) {
      visibleSlides.push({
        item: rawItem as TestimonialRecord,
        itemIndex,
        isFeatured: displayCount === 3 ? offset === 1 : true,
      });
    }
  }

  // Touch swipe handlers for mobile/tablet scrolling
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const diff = startX - endX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const btnCls =
    "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="w-full select-none text-left"
    >
      {/* Inline Row of Cards (never stacked vertically) */}
      <div className="flex flex-row items-stretch gap-6">
        {visibleSlides.map(({ item, itemIndex, isFeatured }) => {
          const slideKey = String(item.id ?? itemIndex);
          const photoUrl = resolveClientImage(item);
          const showPhoto = Boolean(photoUrl && !brokenImages[slideKey]);
          const projectLabel = resolveProjectLabel(item);

          const initials = item.client_name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() ?? "")
            .join("");

          return (
            <figure
              key={`${slideKey}-${isFeatured ? "featured" : "side"}`}
              aria-live={isFeatured ? "polite" : "off"}
              onClick={() => {
                if (displayCount === 3 && !isFeatured) {
                  setActiveIndex((itemIndex - 1 + total) % total);
                }
              }}
              className={`flex min-w-0 flex-1 flex-col justify-between rounded-2xl border bg-white p-6 text-left shadow-card transition-all duration-500 sm:p-8 ${
                isFeatured
                  ? "cursor-default border-orange ring-1 ring-orange/30"
                  : "cursor-pointer border-navy/10 opacity-90 hover:border-navy/25 hover:opacity-100"
              }`}
            >
              <div>
                {/* Top Quote Icon & Optional Related Project Badge */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 items-center justify-center rounded-xl bg-orange/15 text-orange"
                  >
                    <Quote className="size-5" />
                  </span>

                  {projectLabel && (
                    <span className="truncate rounded-md border border-navy/10 bg-navy/[0.04] px-2.5 py-1 font-mono text-xs text-muted">
                      {projectLabel}
                    </span>
                  )}
                </div>

                {/* Client Feedback */}
                <blockquote className="text-[15px] leading-relaxed text-ink sm:text-base">
                  &ldquo;{item.feedback}&rdquo;
                </blockquote>
              </div>

              {/* Client Photo / Fallback Initials & Details */}
              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-navy/10 pt-5">
                {showPhoto && photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={item.client_name}
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [slideKey]: true }))
                    }
                    className="size-12 shrink-0 rounded-full object-cover ring-2 ring-orange/60"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white"
                  >
                    {initials || "CL"}
                  </span>
                )}

                <div className="min-w-0">
                  <div className="truncate font-bold text-navy">
                    {item.client_name}
                  </div>
                  {item.position && (
                    <div className="truncate text-xs text-muted">
                      {item.position}
                    </div>
                  )}
                  {item.company && (
                    <span className="mt-1.5 inline-block rounded-md border border-navy/10 bg-navy/[0.04] px-2 py-0.5 font-mono text-[11px] font-medium text-navy">
                      {item.company}
                    </span>
                  )}
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Bottom Controls: Counter, Dots & Prev/Next Buttons */}
      {total > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs tracking-wider text-muted">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </p>

          {/* Clickable Pagination Dots */}
          <div className="flex items-center gap-2">
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id ?? idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-7 bg-orange"
                      : "w-2 bg-navy/20 hover:bg-navy/40"
                  }`}
                />
              );
            })}
          </div>

          {/* Prev / Next Handle Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              className={btnCls}
              onClick={prev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              className={btnCls}
              onClick={next}
              aria-label="Next testimonial"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

