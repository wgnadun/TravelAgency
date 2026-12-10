"use client";

import * as React from "react";
import { Pause, Play, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Review } from "@/data/reviews";
import { cn } from "@/lib/utils";

const SLIDE_MS = 5000;
const GAP = 16;

export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={cn("h-4 w-4", Math.round(rating) > i ? "fill-gold-400 text-gold-400" : "text-stone-300")} />
      ))}
    </span>
  );
}

/** One guest review. Used in the home slideshow and on the Reviews page. */
export function ReviewCard({ review, className }: { review: Review; className?: string }) {
  const initials = review.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <figure className={cn("flex h-full flex-col rounded-xl border border-stone-200 bg-white p-5 text-stone-800 shadow-sm", className)}>
      {review.rating && <Stars rating={review.rating} />}
      <blockquote className="mt-3 line-clamp-5 flex-1 text-sm leading-relaxed text-stone-700">“{review.quote}”</blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-display text-sm text-white">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-brand-950">
            {review.name}
            {review.sample && (
              <span className="ml-2 rounded-full bg-gold-300 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wider text-brand-950">
                Sample
              </span>
            )}
          </span>
          <span className="block text-xs text-stone-500">
            {review.country} · {review.trip}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Testimonials({ reviews }: { reviews: Review[] }) {
  const track = React.useRef<HTMLUListElement>(null);
  const [position, setPosition] = React.useState({ index: 0, steps: 1 });
  const [paused, setPaused] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const reducedMotion = React.useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const count = reviews.length;

  const stepSize = () => {
    const card = track.current?.firstElementChild as HTMLElement | null;
    return card ? card.offsetWidth + GAP : 1;
  };

  /** Number of stops the slideshow has, and which one is showing. */
  const measure = React.useCallback(() => {
    const el = track.current;
    if (!el) return;
    const step = stepSize();
    const steps = Math.max(1, Math.round((el.scrollWidth - el.clientWidth) / step) + 1);
    setPosition({ index: Math.min(steps - 1, Math.round(el.scrollLeft / step)), steps });
  }, []);

  React.useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, count]);

  const goTo = React.useCallback(
    (index: number) => {
      const el = track.current;
      if (!el) return;
      el.scrollTo({ left: index * stepSize(), behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion],
  );

  const moves = position.steps > 1;
  const playing = moves && !paused && !hovering && !reducedMotion;

  React.useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => goTo(position.index + 1 >= position.steps ? 0 : position.index + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, position, goTo]);

  if (count === 0) return null;

  return (
    <section aria-labelledby="reviews-title" className="relative overflow-hidden bg-brand-950 py-10 text-white md:py-12">
      <Container
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        <h2 id="reviews-title" className="reveal text-center font-display text-2xl font-light sm:text-4xl">
          What our travellers say
        </h2>

        <ul
          ref={track}
          onScroll={measure}
          aria-roledescription="carousel"
          aria-label="Guest reviews"
          className="reveal mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review, i) => (
            <li key={i} className="w-[88%] shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]">
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>

        {moves && (
          <div className="mt-5 flex items-center justify-center gap-1">
            {Array.from({ length: position.steps }, (_, i) => (
              <button key={i} type="button" onClick={() => goTo(i)} aria-label={`Show reviews, position ${i + 1} of ${position.steps}`} aria-current={i === position.index} className="group flex h-6 items-center px-1">
                <span className={cn("block h-1 rounded-full transition-all duration-500", i === position.index ? "w-8 bg-gold-400" : "w-4 bg-white/30 group-hover:bg-white/60")} />
              </button>
            ))}
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? "Play review slideshow" : "Pause review slideshow"}
                className="ml-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-white/80 hover:border-gold-400 hover:text-gold-300"
              >
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
