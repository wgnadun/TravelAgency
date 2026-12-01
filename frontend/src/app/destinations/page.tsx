import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { Explorer } from "@/components/common/explorer";
import { IslandMap } from "@/components/common/island-map";
import { SeasonPlanner } from "@/components/home/season-planner";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore Sri Lanka's cultural sites, hill country, beaches and national parks.",
};

// Re-render daily so the season planner opens on the current month.
export const revalidate = 86400;

export default function DestinationsPage() {
  const items = destinations.map((d) => ({
    href: `/destinations/${d.slug}`,
    anchor: `destination-${d.slug}`,
    title: d.name,
    eyebrow: d.region,
    description: d.description,
    details: {
      tagline: d.tagline,
      facts: [
        { label: "Best time", value: d.bestTime },
        { label: "Suggested stay", value: d.stay },
      ],
      highlights: d.highlights,
      tags: d.idealFor,
    },
    image: d.image,
    tags: { region: d.region },
    keywords: [d.tagline, ...d.highlights, ...d.idealFor].join(" "),
  }));

  return (
    <>
      <PageHero image="aerialBay" title="Where would you like to go?" intro="Ancient cities, misty hills, wild parks and warm coastlines, all on one island." />
      <IslandMap inPage />
      <Explorer
        overlap={false}
        noun="destinations"
        items={items}
        filters={[{ name: "region", label: "All regions", options: [...new Set(destinations.map((d) => d.region))] }]}
      />
      <SeasonPlanner initialMonth={new Date().getMonth()} />
    </>
  );
}
