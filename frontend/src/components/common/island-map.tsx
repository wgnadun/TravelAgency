"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowDown, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { destinations, type Destination } from "@/data/destinations";
import { getImage } from "@/data/images";
import { coastline, mapSize, toPercent } from "@/data/sri-lanka-map";
import { jumpToDestination } from "@/lib/jump-to-destination";
import { cn } from "@/lib/utils";

function Bubble({ place, position }: { place: Destination; position: { left: number; top: number } }) {
  // Keep the bubble inside the map: open downwards near the top, shift near the sides.
  const below = position.top < 45;
  const shift = position.left > 68 ? "-82%" : position.left < 30 ? "-18%" : "-50%";
  const arrow = position.left > 68 ? "82%" : position.left < 30 ? "18%" : "50%";

  return (
    <span
      className={cn("map-bubble pointer-events-none absolute z-20 w-48", below ? "top-full mt-3" : "bottom-full mb-3")}
      style={{ left: "50%", translate: `${shift} 0` }}
    >
      <span className="block overflow-hidden rounded-2xl bg-white text-left shadow-2xl">
        {place.image && (
          <span className="relative block h-24">
            <Image src={getImage(place.image).src} alt="" fill sizes="192px" style={{ objectPosition: getImage(place.image).position }} className="object-cover" />
          </span>
        )}
        <span className="block px-3.5 py-2.5">
          <span className="block font-display text-lg leading-tight text-brand-950">{place.name}</span>
          <span className="block text-xs text-stone-500">{place.tagline}</span>
          <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-brand-500">Click to view</span>
        </span>
      </span>
      <span
        className={cn("absolute h-3 w-3 -translate-x-1/2 rotate-45 bg-white", below ? "-top-1.5" : "-bottom-1.5")}
        style={{ left: arrow }}
      />
    </span>
  );
}

/**
 * Interactive map of popular places. With `inPage`, choosing a place scrolls to
 * its card below; otherwise it opens the Destinations page and scrolls there.
 */
export function IslandMap({ inPage = false }: { inPage?: boolean }) {
  const router = useRouter();
  const [active, setActive] = React.useState<string | null>(null);
  // Touch screens have no hover: the first tap shows the bubble, the second goes.
  const touched = React.useRef(false);

  const choose = (slug: string) => {
    if (touched.current && active !== slug) {
      setActive(slug);
      return;
    }
    setActive(null);
    if (inPage) jumpToDestination(slug);
    else router.push(`/destinations?place=${slug}`);
  };

  const interaction = (slug: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      touched.current = e.pointerType === "touch";
    },
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "touch") setActive(slug);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "touch") setActive(null);
    },
    onFocus: (e: React.FocusEvent) => {
      if (e.target.matches(":focus-visible")) setActive(slug);
    },
    onBlur: () => setActive((current) => (current === slug ? null : current)),
    onClick: () => choose(slug),
  });

  return (
    <section aria-labelledby="island-map-title" className="screen relative overflow-hidden bg-brand-950 py-16 text-white">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">Island map</p>
            <h2 id="island-map-title" className="mt-3 font-display text-3xl sm:text-5xl">
              Find your next stop
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              Move over the map to reveal popular places. Point at one for a preview, then click to jump to its card.
              On a phone, tap once to preview and again to open.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-2">
              {destinations.map((place) => (
                <li key={place.slug}>
                  <button
                    type="button"
                    {...interaction(place.slug)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-full border px-4 py-2 text-left text-sm",
                      active === place.slug ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/20 hover:border-gold-300",
                    )}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{place.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="island-map group relative mx-auto" style={{ aspectRatio: `${mapSize.width} / ${mapSize.height}`, "--map-ratio": mapSize.width / mapSize.height } as React.CSSProperties}>
            <svg viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
              <path
                d={coastline}
                className="fill-brand-900 stroke-brand-300/70 transition-all duration-500 group-hover:fill-brand-700 group-hover:stroke-gold-300"
                strokeWidth={3}
                strokeLinejoin="round"
              />
            </svg>
            <p aria-hidden className="map-hint pointer-events-none absolute inset-x-0 bottom-[18%] text-center text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              Hover to explore
            </p>

            {destinations.map((place, i) => {
              const position = toPercent(place.lat, place.lon);
              const isActive = active === place.slug;
              return (
                <button
                  key={place.slug}
                  type="button"
                  aria-label={`${place.name}: ${place.tagline}`}
                  data-pin={place.slug}
                  data-active={isActive}
                  {...interaction(place.slug)}
                  className={cn("map-pin absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center", isActive ? "z-30" : "z-10")}
                  style={{ left: `${position.left}%`, top: `${position.top}%`, transitionDelay: `${i * 35}ms` }}
                >
                  <span className={cn("block rounded-full border-2 border-white bg-gold-400 shadow-lg transition-all", isActive ? "h-5 w-5" : "h-3 w-3")} />
                  {isActive && <span aria-hidden className="pointer-events-none absolute h-6 w-6 animate-ping rounded-full bg-gold-300/60" />}
                  {isActive && <Bubble place={place} position={position} />}
                </button>
              );
            })}
          </div>
        </div>
        {inPage && (
          <p className="mt-6 hidden items-center justify-center gap-2 text-xs text-white/50 lg:flex">
            <ArrowDown className="h-3.5 w-3.5" /> All destinations are listed below
          </p>
        )}
      </Container>
    </section>
  );
}
