import { getDestination } from "@/data/destinations";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/common/page-hero";
import { Explorer } from "@/components/common/explorer";
import { CtaBand } from "@/components/common/blocks";
import { durationBand, durations, travelStyles } from "@/data/filters";
import { packages } from "@/data/tours";

export const metadata = pageMeta("/packages", "Sri Lanka Tour Packages", "Compare private Sri Lanka itineraries by duration and travel style, including spice trails, safaris, family trips and honeymoons.", "elephantFamily");

export default async function PackagesPage({ searchParams }: PageProps<"/packages">) {
  const initial: Record<string, string> = {};
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") initial[key] = value.slice(0, 100);
  }

  const items = packages.map((p) => ({
    href: `/packages/${p.slug}`,
    title: p.title,
    eyebrow: `${p.durationDays} days / ${p.durationDays - 1} nights · ${p.category}`,
    description: p.overview,
    image: p.image,
    linkLabel: "View itinerary",
    order: p.durationDays,
    tourSlug: p.slug,
    tags: { style: p.category, duration: durationBand(p.durationDays) },
    keywords: [...p.route.map((slug) => getDestination(slug)?.name), ...p.highlights, ...p.itinerary.map((d) => `${d.title} ${d.detail}`)].join(" "),
  }));

  return (
    <>
      <PageHero title="Private journeys across Sri Lanka" intro="Every itinerary can be adjusted. Prices depend on dates, group size and hotels, so we quote each trip individually." image="elephantFamily" />
      <Explorer
        key={JSON.stringify(initial)}
        noun="packages"
        items={items}
        initial={initial}
        durationSort
        filters={[
          { name: "style", label: "All travel styles", options: travelStyles },
          { name: "duration", label: "Any length", options: durations },
        ]}
      />
      <CtaBand />
    </>
  );
}
