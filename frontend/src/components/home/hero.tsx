"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { goldLink } from "@/components/common/blocks";
import { getImage, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

const slides: { image: ImageKey; label: string; href: string; position?: string }[] = [
  { image: "sigiriya", label: "Sigiriya Rock Fortress", href: "/destinations/sigiriya" },
  { image: "aerialBay", label: "Southern coast", href: "/packages/southern-coast-escape" },
  { image: "perahera", label: "Kandy Esala Perahera · July or August", href: "/destinations/kandy" },
  { image: "surfAerial", label: "Surf and sea", href: "/activities", position: "50% 5%" },
  { image: "surferSunset", label: "Sunset on the beach", href: "/destinations/mirissa" },
];

const SLIDE_MS = 6000;

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Hero() {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  // Photos are only downloaded once they are about to be shown.
  const [loaded, setLoaded] = React.useState(2);
  const reducedMotion = React.useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const playing = !paused && !reducedMotion;

  const show = (index: number) => {
    setActive(index);
    setLoaded((count) => Math.max(count, index + 2));
  };

  React.useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = (active + 1) % slides.length;
      setActive(next);
      setLoaded((count) => Math.max(count, next + 2));
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  const current = slides[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights of Sri Lanka"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-brand-950 text-center text-white"
    >
      <div aria-hidden className="absolute inset-0">
        {slides.slice(0, loaded).map((slide, i) => (
          <div
            key={slide.image}
            data-slide={slide.image}
            className={cn("absolute inset-0 transition-opacity duration-[1600ms]", i === active ? "opacity-100" : "opacity-0")}
          >
            <Image
              src={getImage(slide.image).src}
              alt=""
              fill
              sizes="100vw"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              style={{ objectPosition: slide.position ?? getImage(slide.image).position }}
              className={cn(
                "object-cover transition-transform ease-out duration-[7600ms]",
                i === active && !reducedMotion ? "scale-110" : "scale-100",
              )}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/60 via-brand-950/30 to-brand-950/70" />

      <Container className="rise relative pb-44 pt-28 [text-shadow:0_2px_18px_rgb(4_31_38/0.55)]">
        <p className="font-script text-4xl text-gold-300 sm:text-5xl">Ayubowan</p>
        <h1 className="mx-auto mt-3 max-w-4xl text-balance font-display text-4xl font-light leading-tight sm:text-6xl">
          Sri Lanka, designed around you
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base text-white/90">
          Private, tailor-made journeys with a local team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 [text-shadow:none]">
          <Link href="/tailor-made" className={goldLink}>Design my journey</Link>
          <Link
            href="/packages"
            className="inline-flex items-center rounded-full border border-white/60 px-7 py-3.5 text-xs font-bold uppercase tracking-wider backdrop-blur hover:bg-white/15"
          >
            View packages
          </Link>
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-16 flex flex-col items-center gap-3 sm:flex-row sm:justify-between md:bottom-32">
        <Link href={current.href} className="flex items-center gap-2 text-sm font-medium hover:text-gold-300">
          <MapPin className="h-4 w-4 text-gold-300" />
          {current.label}
        </Link>
        <div className="flex items-center gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show slide ${i + 1}: ${slide.label}`}
              aria-current={i === active}
              className="group flex h-8 items-center px-1"
            >
              <span
                className={cn(
                  "block h-1 rounded-full transition-all duration-500",
                  i === active ? "w-10 bg-gold-400" : "w-5 bg-white/50 group-hover:bg-white",
                )}
              />
            </button>
          ))}
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 hover:bg-white/15"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}
