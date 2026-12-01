import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand, Heading } from "@/components/common/blocks";
import { packages } from "@/data/tours";

export const metadata: Metadata = {
  title: "Tour Packages",
  description: "Multi-day private Sri Lanka tour packages, all customisable.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Packages" title="Private journeys across Sri Lanka" image="elephants" />
      <Band>
        <Heading title="Choose a starting point" intro="Every itinerary can be adjusted. Prices depend on dates, group size and hotels, so we quote each trip individually." />
        <CardGrid>
          {packages.map((p) => (
            <ContentCard key={p.slug} href={`/packages/${p.slug}`} title={p.title} eyebrow={`${p.durationDays} days · ${p.category}`} description={p.overview} image={p.image} linkLabel="View itinerary" />
          ))}
        </CardGrid>
      </Band>
      <CtaBand />
    </>
  );
}
