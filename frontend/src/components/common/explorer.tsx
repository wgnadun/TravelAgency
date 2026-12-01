"use client";

import * as React from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { CardGrid, ContentCard, type CardData } from "./content-card";

export interface ExplorerItem extends CardData {
  /** Values matched by the filter dropdowns, keyed by filter name. */
  tags: Record<string, string>;
  /** Extra text matched by the search box. */
  keywords?: string;
  order?: number;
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
}: {
  items: ExplorerItem[];
  filters: ExplorerFilter[];
  initial?: Record<string, string>;
  noun: string;
  durationSort?: boolean;
}) {
  const [query, setQuery] = React.useState(initial.q ?? "");
  const [selected, setSelected] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(
      filters.map((f) => [f.name, f.options.includes(initial[f.name]) ? initial[f.name] : ""]),
    ),
  );
  const [sort, setSort] = React.useState("featured");
  const [layout, setLayout] = React.useState<"grid" | "list">("grid");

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
    <section className="bg-sand pb-20">
      <Container>
        <div className="relative z-10 -mt-12 grid md:-mt-28 gap-3 rounded-xl bg-white p-4 shadow-xl sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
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
          <div className="flex items-center gap-2">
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
            <button type="button" onClick={reset} className="mt-3 text-sm font-bold text-brand-700 underline">
              Clear search and filters
            </button>
          </div>
        ) : layout === "grid" ? (
          <CardGrid>
            {results.map((item) => (
              <ContentCard key={item.href} {...item} />
            ))}
          </CardGrid>
        ) : (
          <div className="space-y-5">
            {results.map((item) => (
              <ContentCard key={item.href} {...item} layout="list" />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
