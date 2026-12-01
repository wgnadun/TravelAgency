import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand } from "@/components/common/blocks";
import { activities } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Activities",
  description: "Safaris, heritage visits, rail journeys, water sports, hiking and wellness in Sri Lanka.",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero eyebrow="Activities" title="Things to do in Sri Lanka" image="beach" />
      <Band>
        <CardGrid>
          {activities.map((a) => (
            <ContentCard key={a.title} href={`/contact?interest=${encodeURIComponent(a.title)}`} title={a.title} eyebrow={a.where} description={a.description} image={a.image} linkLabel="Enquire" />
          ))}
        </CardGrid>
      </Band>
      <CtaBand />
    </>
  );
}
