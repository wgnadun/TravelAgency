"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { destinations } from "@/data/destinations";
import { images } from "@/data/images";
import { isGoodMonth, months } from "@/data/seasons";
import { cn } from "@/lib/utils";

export function SeasonPlanner({ initialMonth }: { initialMonth: number }) {
  const [month, setMonth] = React.useState(initialMonth);
  const matches = destinations.filter((d) => isGoodMonth(d.bestTime, month));

  return (
    <section id="seasons" className="scroll-mt-16 screen bg-brand-950 py-20 text-white md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">Season planner</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              When are you <em className="text-gold-300">travelling?</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              Sri Lanka has two monsoons, so the best places change through the year. Choose a month to see where we
              would look first. Weather varies, so treat this as a guide.
            </p>
            <div role="group" aria-label="Month of travel" className="mt-8 grid grid-cols-4 gap-2">
              {months.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={month === i}
                  aria-label={name}
                  onClick={() => setMonth(i)}
                  className={cn(
                    "rounded-full border py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors",
                    month === i ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white/20 hover:border-gold-300",
                  )}
                >
                  {name.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p role="status" className="mb-4 text-sm text-white/70">
              {matches.length > 0
                ? `${matches.length} places at their best in ${months[month]}`
                : `${months[month]} is between peak seasons`}
            </p>
            {matches.length === 0 && (
              <p className="mb-4 max-w-md text-sm leading-relaxed text-white/80">
                None of our listed places is in its peak window, but you can still travel well.{" "}
                <Link href="/contact" className="font-semibold text-gold-300 underline">Ask us for a route</Link>.
              </p>
            )}
            <ul className="grid max-h-[26rem] gap-x-6 overflow-y-auto pr-2 sm:grid-cols-2">
              {matches.map((d) => (
                <li key={d.slug} className="border-b border-white/10">
                  <Link href={`/destinations/${d.slug}`} className="group flex items-center gap-4 py-3">
                    <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md bg-gradient-to-br from-brand-500 to-brand-900">
                      {d.image && <Image src={images[d.image].src} alt="" fill sizes="80px" className="object-cover" />}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-xl group-hover:text-gold-300">{d.name}</span>
                      <span className="text-xs text-white/60">{d.tagline}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 group-hover:text-gold-300" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="mt-6 inline-block font-semibold text-gold-300 underline" href={"/tailor-made?month=" + months[month] + "#planner"}>Plan a trip in {months[month]}</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
