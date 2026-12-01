import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand, Heading } from "@/components/common/blocks";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/tours";

export const metadata: Metadata = {
  title: "Wildlife & Safari Expeditions",
  description: "Leopards, elephants and whales: plan a Sri Lanka wildlife journey.",
};

export default function WildlifePage() {
  const parks = destinations.filter((d) => d.region === "Wilds & National Parks");
  const safaris = packages.filter((p) => p.category === "Wildlife & Safari");

  return (
    <>
      <PageHero eyebrow="Wildlife & safari" title="Meet the wild side of the island" image="elephants" />
      <Band>
        <Heading title="Parks and expeditions" intro="Sightings are never guaranteed, but good timing and patient guides make a real difference." />
        <CardGrid>
          {parks.map((d) => (
            <ContentCard key={d.slug} href={`/destinations/${d.slug}`} title={d.name} eyebrow={`Best: ${d.bestTime}`} description={d.description} image={d.image} />
          ))}
          {safaris.map((p) => (
            <ContentCard key={p.slug} href={`/packages/${p.slug}`} title={p.title} eyebrow={`${p.durationDays} days`} description={p.overview} image={p.image} linkLabel="View itinerary" />
          ))}
        </CardGrid>
      </Band>
      <CtaBand />
    </>
  );
}
