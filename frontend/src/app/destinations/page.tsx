import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand } from "@/components/common/blocks";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore Sri Lanka's cultural sites, hill country, beaches and national parks.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero eyebrow="Destinations" title="Where would you like to go?" intro="Ancient cities, misty hills, wild parks and warm coastlines, all on one island." />
      <Band>
        <CardGrid>
          {destinations.map((d) => (
            <ContentCard key={d.slug} href={`/destinations/${d.slug}`} title={d.name} eyebrow={d.region} description={d.tagline} image={d.image} />
          ))}
        </CardGrid>
      </Band>
      <CtaBand />
    </>
  );
}
