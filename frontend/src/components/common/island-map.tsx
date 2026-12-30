"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowDown, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { destinations, type Destination } from "@/data/destinations";
import { getImage } from "@/data/images";
import { coastline, districtBorders, districts, mapSize, provinceBorders, toPercent } from "@/data/sri-lanka-map";
import { jumpToDestination } from "@/lib/jump-to-destination";
import { cn } from "@/lib/utils";

/** One soft colour per province. */
const provinceColours: Record<string, string> = {
  Northern: "#dcecf6",
  "North Central": "#f6ecd6",
  "North Western": "#e4f0df",
  Eastern: "#f4e1dc",
  Central: "#d3ebe4",
  Western: "#ece6f4",
  Sabaragamuwa: "#f3e8c9",
  Uva: "#dfe5f5",
  Southern: "#d5ebee",
};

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
      <span className="block overflow-hidden rounded-2xl border border-brand-100 bg-white text-left shadow-2xl">
        {place.image && (
          <span className="relative block h-24">
            <Image src={getImage(place.image).src} alt="" fill sizes="192px" style={{ objectPosition: getImage(place.image).position }} className="object-cover" />
          </span>
        )}
        <span className="block px-3.5 py-2.5">
          <span className="block font-display text-lg leading-tight text-brand-950">{place.name}</span>
          <span className="block text-xs text-stone-500">{place.tagline}</span>
          <span className="block text-xs font-medium text-brand-700">{place.district} District</span>
          <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-brand-500">Click to view</span>
        </span>
      </span>
      <span
        className={cn("absolute h-3 w-3 -translate-x-1/2 rotate-45 border-brand-100 bg-white", below ? "-top-1.5 border-l border-t" : "-bottom-1.5 border-b border-r")}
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
  const [pointed, setPointed] = React.useState<string | null>(null);
  // The district of the chosen place wins over the one under the pointer.
  const shownName = destinations.find((d) => d.slug === active)?.district ?? pointed;
  const shown = districts.find((d) => d.name === shownName);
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
    <section aria-labelledby="island-map-title" className="screen relative overflow-hidden bg-white py-16 text-brand-950">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Island map</p>
            <h2 id="island-map-title" className="mt-3 font-display text-3xl sm:text-5xl">
              Find your next stop
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-600">
              Twenty-five districts in nine provinces. Move over the map to reveal popular places. Point at one for a preview, then click to jump to its card.
              On a phone, tap once to preview and again to open.
            </p>
            <ul className="mt-7 grid max-h-80 grid-cols-2 gap-2 overflow-y-auto pr-1">
              {destinations.map((place) => (
                <li key={place.slug}>
                  <button
                    type="button"
                    {...interaction(place.slug)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-full border px-2 py-2 text-left sm:px-4 text-sm",
                      active === place.slug ? "border-brand-700 bg-brand-700 text-white" : "border-stone-200 hover:border-brand-500 hover:bg-brand-50",
                    )}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="text-xs sm:text-sm">{place.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            <p aria-live="polite" data-caption className="mt-5 min-h-5 text-sm text-brand-950">
              {shown ? (
                <>
                  <strong>{shown.name} District</strong> · {shown.province} Province
                </>
              ) : (
                <span className="text-stone-500">Point at the map to see a district.</span>
              )}
            </p>
            <ul aria-label="Province colours" className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-stone-600">
              {Object.entries(provinceColours).map(([province, colour]) => (
                <li key={province} className="flex items-center gap-1.5">
                  <span aria-hidden className="h-3 w-3 rounded-sm border border-brand-700/40" style={{ background: colour }} />
                  {province}
                </li>
              ))}
            </ul>
          </div>

          <div className="island-map group relative mx-auto" style={{ aspectRatio: `${mapSize.width} / ${mapSize.height}`, "--map-ratio": mapSize.width / mapSize.height } as React.CSSProperties}>
            <svg
              viewBox={`0 0 ${mapSize.width} ${mapSize.height}`}
              role="img"
              aria-label={`Map of Sri Lanka showing its ${districts.length} districts: ${districts.map((d) => d.name).join(", ")}`}
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              {districts.map((district) => (
                <path
                  key={district.name}
                  d={district.path}
                  data-district={district.name}
                  data-current={shown?.name === district.name}
                  className="district"
                  fill={provinceColours[district.province]}
                  onPointerEnter={() => setPointed(district.name)}
                  onPointerLeave={(e) => e.pointerType !== "touch" && setPointed(null)}
                />
              ))}
              <path d={districtBorders} fill="none" className="pointer-events-none stroke-brand-700/80" strokeWidth={1.5} strokeLinecap="round" />
              <path d={provinceBorders} fill="none" className="pointer-events-none stroke-brand-950" strokeWidth={3} strokeLinecap="round" />
              <path d={coastline} fill="none" className="pointer-events-none stroke-brand-700" strokeWidth={2.5} strokeLinecap="round" />
              {districts.map((district) => (
                <text
                  key={district.name}
                  x={district.label.x}
                  y={district.label.y}
                  textAnchor="middle"
                  className="pointer-events-none select-none fill-brand-950/80 font-medium"
                  fontSize={13}
                >
                  {district.name.split(" ").map((word, i) => (
                    <tspan key={word} x={district.label.x} dy={i === 0 ? 0 : 15}>
                      {word}
                    </tspan>
                  ))}
                </text>
              ))}
            </svg>
            <p aria-hidden className="map-hint pointer-events-none absolute right-0 top-[9%] w-32 text-right text-xs font-semibold uppercase tracking-[0.25em] text-brand-700">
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
                  <span className={cn("block rounded-full border-2 border-white shadow-lg transition-all", isActive ? "h-5 w-5 bg-gold-400" : "h-3.5 w-3.5 bg-brand-900")} />
                  {isActive && <span aria-hidden className="pointer-events-none absolute h-6 w-6 animate-ping rounded-full bg-gold-300/60" />}
                  {isActive && <Bubble place={place} position={position} />}
                </button>
              );
            })}
          </div>
        </div>
        {inPage && (
          <p className="mt-6 hidden items-center justify-center gap-2 text-xs text-stone-500 lg:flex">
            <ArrowDown className="h-3.5 w-3.5" /> All destinations are listed below
          </p>
        )}
      </Container>
    </section>
  );
}
