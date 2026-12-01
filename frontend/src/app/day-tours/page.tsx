import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand } from "@/components/common/blocks";
import { dayTours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Day Tours",
  description: "Private day trips from Colombo, Kandy, Sigiriya and Ella.",
};

export default function DayToursPage() {
  return (
    <>
      <PageHero eyebrow="Day tours" title="Make a single day count" image="train" />
      <Band>
        <CardGrid>
          {dayTours.map((t) => (
            <ContentCard key={t.title} href={`/contact?interest=${encodeURIComponent(t.title)}`} title={t.title} eyebrow={`${t.duration} · from ${t.from}`} description={t.overview} image={t.image} linkLabel="Enquire" />
          ))}
        </CardGrid>
      </Band>
      <CtaBand />
    </>
  );
}
