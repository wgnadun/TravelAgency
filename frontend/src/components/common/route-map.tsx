"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { coastline, mapSize, toPercent } from "@/data/sri-lanka-map";
import type { Destination } from "@/data/destinations";
import { getImage } from "@/data/images";

export function RouteMap({ stops }: { stops: Destination[] }) {
  const [index, select] = useState(0);
  const current = stops[index];
  const points = stops.map(({lat, lon}) => {
    const { left, top } = toPercent(lat, lon);
    return { x: left * mapSize.width / 100, y: top * mapSize.height / 100 };
  });

  return <section className="mt-10 print:hidden">
    <h2 className="font-display text-3xl text-brand-950">Explore the route</h2>
    <p className="mt-2 text-sm text-stone-600">{stops.length > 1 ? "Select a stop to preview it. Lines show the sequence of key places." : "One base for the duration of your stay."}</p>
    <div className="mt-6 grid items-center gap-6 rounded-2xl bg-sand p-5 sm:grid-cols-[1fr_1.5fr]">
      <svg viewBox="-20 -20 619 1040" aria-hidden="true" className="mx-auto h-60 max-w-full sm:h-80">
        <path d={coastline} strokeWidth={4} className="fill-brand-100 stroke-brand-700" />
        <polyline points={points.map(p => p.x + "," + p.y).join(" ")} strokeWidth={6} strokeDasharray="10 6" className="fill-none stroke-brand-700" />
        {points.map(({x, y}, i) => <circle key={i} cx={x} cy={y} r={13} strokeWidth={4} className="fill-brand-900 stroke-white" />)}
        <circle cx={points[index].x} cy={points[index].y} r={20} className="fill-gold-400 stroke-brand-950" strokeWidth={5} />
      </svg>
      <div>
        <div className="flex flex-wrap gap-2">
          {stops.map((d,i) => <button key={d.slug} type="button" aria-pressed={index === i} onClick={() => select(i)}
            className={"rounded-full border px-3 py-2 text-xs font-semibold " + (index === i ? "bg-brand-700 text-white" : "border-stone-200 bg-white")}>
            {i + 1} · {d.name}
          </button>)}
        </div>
        <div aria-live="polite" className="mt-4">
          {current.image && <div className="relative mb-3 aspect-[2/1] overflow-hidden rounded-xl">
            <Image fill sizes="(max-width: 640px) 88vw, 360px" src={getImage(current.image).src} alt={getImage(current.image).alt} className="object-cover" />
          </div>}
          <Link className="font-display text-xl text-brand-700 underline" href={"/destinations/" + current.slug}>{current.name}</Link>
          <p className="mt-1 text-sm text-stone-600">{current.tagline}</p>
        </div>
      </div>
    </div>
  </section>;
}
