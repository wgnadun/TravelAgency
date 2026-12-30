import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, Heading } from "@/components/common/blocks";
import { TripPlanner } from "@/components/common/trip-planner";
import { months } from "@/data/seasons";

export const metadata: Metadata = {
  title: "Tailor-Made Tours",
  description: "Design a private Sri Lanka itinerary around your dates, interests and pace.",
};

export default async function TailorMadePage({ searchParams }: PageProps<"/tailor-made">) {
  const { month } = await searchParams;
  const start = typeof month === "string" && months.includes(month) ? month : "";
  return (
    <>
      <PageHero image="frescoes" title="Your journey, designed around you" />
      <Band>
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div>
            <Heading title="How it works" />
            <CheckList
              items={[
                "Share your dates, group and interests",
                "We propose a route and stays",
                "Refine it together until it feels right",
                "Confirm, then travel with your chauffeur-guide",
              ]}
            />
          </div>
          <div className="order-first lg:order-last lg:col-span-2">
            <TripPlanner initialMonth={start} key={start} />
          </div>
        </div>
      </Band>
    </>
  );
}
