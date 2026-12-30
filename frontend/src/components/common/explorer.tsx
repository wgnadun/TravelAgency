"use client";

import * as React from "react";
import Link from "next/link";
import { SaveTour } from "./saved-tours";
import { LayoutGrid, List, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { JUMP_EVENT, scrollToCard } from "@/lib/jump-to-destination";
import { cn } from "@/lib/utils";
import { CardGrid, ContentCard, type CardData } from "./content-card";

export interface ExplorerItem extends CardData {
  /** Values matched by the filter dropdowns, keyed by filter name. */
  tags: Record<string, string>;
  /** Extra text matched by the search box. */
  keywords?: string;
  order?: number;
  tourSlug?: string;
}

export interface ExplorerFilter {
  name: string;
  label: string;
  options: string[];
}

const control =
  "h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-sm text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500";

export function Explorer({
  items,
  filters,
  initial = {},
  noun,
  durationSort = false,
  overlap = true,
}: {
  items: ExplorerItem[];
  filters: ExplorerFilter[];
  initial?: Record<string, string>;
  noun: string;
  durationSort?: boolean;
  /** Pull the search bar up over the section above. */
  overlap?: boolean;
}) {
  const [query, setQuery] = React.useState(initial.q ?? "");
  const [selected, setSelected] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(
      filters.map((f) => [f.name, f.options.includes(initial[f.name]) ? initial[f.name] : ""]),
    ),
  );
  const [sort, setSort] = React.useState("featured");
  const [layout, setLayout] = React.useState<"grid" | "list">("grid");

  // A card chosen on the map may be filtered out, so clear filters before scrolling.
  const [target, setTarget] = React.useState<{ slug: string } | null>(null);
  React.useEffect(() => {
    const jump = (slug: string) => {
      setQuery("");
      setSelected(Object.fromEntries(filters.map((f) => [f.name, ""])));
      setTarget({ slug });
    };
    const onJump = (e: Event) => jump((e as CustomEvent<string>).detail);
    window.addEventListener(JUMP_EVENT, onJump);

    // Arriving from the map on another page: wait for the page transition first.
    const requested = new URLSearchParams(window.location.search).get("place");
    const timer = requested ? window.setTimeout(() => jump(requested), 600) : undefined;

    return () => {
      window.removeEventListener(JUMP_EVENT, onJump);
      window.clearTimeout(timer);
    };
  }, [filters]);

  React.useEffect(() => {
    if (target) scrollToCard(target.slug);
  }, [target]);

  const needle = query.trim().toLowerCase();
  const results = items.filter(
    (item) =>
      filters.every((f) => !selected[f.name] || item.tags[f.name] === selected[f.name]) &&
      (!needle ||
        `${item.title} ${item.eyebrow} ${item.description} ${item.keywords ?? ""}`.toLowerCase().includes(needle)),
  );
  if (sort === "name") results.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "duration") results.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const reset = () => {
    setQuery("");
    setSelected(Object.fromEntries(filters.map((f) => [f.name, ""])));
  };

  return (
    <section className={cn("bg-sand pb-20", !overlap && "pt-24")}>
      <Container>
        <div className={cn("relative z-10 grid gap-3 rounded-xl bg-white p-4 shadow-xl sm:grid-cols-2 sm:p-5 lg:grid-cols-4", overlap && "-mt-12 md:-mt-28")}>
          <label className={cn("relative block sm:col-span-2", filters.length === 1 && "lg:col-span-3")}>
            <span className="sr-only">Search {noun}</span>
            <Search className="absolute left-4 top-4 h-4 w-4 text-brand-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${noun}…`}
              className={cn(control, "pl-11")}
            />
          </label>
          {filters.map((f) => (
            <label key={f.name}>
              <span className="sr-only">{f.label}</span>
              <select
                name={f.name}
                value={selected[f.name]}
                onChange={(e) => setSelected({ ...selected, [f.name]: e.target.value })}
                className={control}
              >
                <option value="">{f.label}</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-7 text-sm text-stone-600">
          <p role="status">
            Showing {results.length} of {items.length} {noun}
          </p>
          {items.some(item => item.tourSlug) && <Link className="font-semibold text-brand-700 underline" href="/saved">Compare saved tours</Link>}
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={cn(control, "h-10 w-auto")}>
                <option value="featured">Recommended</option>
                <option value="name">Name (A–Z)</option>
                {durationSort && <option value="duration">Shortest first</option>}
              </select>
            </label>
            {(["grid", "list"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setLayout(mode)}
                aria-label={`${mode} view`}
                aria-pressed={layout === mode}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl border",
                  layout === mode ? "border-brand-700 bg-brand-700 text-white" : "border-stone-200 bg-white",
                )}
              >
                {mode === "grid" ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>

        {results.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <p className="text-stone-600">Nothing matches those choices.</p>
            <Link href={"/tailor-made#planner"} className="mt-4 block font-semibold text-brand-700 underline">Design a custom route</Link>
            <button type="button" onClick={reset} className="mt-3 text-sm font-bold text-brand-700 underline">
              Clear search and filters
            </button>
          </div>
        ) : layout === "grid" ? (
          <CardGrid>
            {results.map((item) => (
              item.tourSlug ? <div className="space-y-3" key={item.href}><ContentCard {...item} /><SaveTour slug={item.tourSlug} /></div> : <ContentCard key={item.href} {...item} />
            ))}
          </CardGrid>
        ) : (
          <div className="space-y-5">
            {results.map((item) => (
              <div className="space-y-3" key={item.href}><ContentCard {...item} layout="list" />{item.tourSlug && <SaveTour slug={item.tourSlug} />}</div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
