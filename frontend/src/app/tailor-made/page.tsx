import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, Heading } from "@/components/common/blocks";
import { EnquiryForm } from "@/components/common/enquiry-form";

export const metadata: Metadata = {
  title: "Tailor-Made Tours",
  description: "Design a private Sri Lanka itinerary around your dates, interests and pace.",
};

export default function TailorMadePage() {
  return (
    <>
      <PageHero eyebrow="Tailor-made" title="Your journey, designed around you" />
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
          <div className="lg:col-span-2">
            <EnquiryForm interest="Tailor-made itinerary" />
          </div>
        </div>
      </Band>
    </>
  );
}
