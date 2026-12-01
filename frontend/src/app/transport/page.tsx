import type { Metadata } from "next";
import { Car } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, CtaBand, Heading } from "@/components/common/blocks";
import { vehicles } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Our Transport",
  description: "Private, air-conditioned vehicles with chauffeur-guides across Sri Lanka.",
};

export default function TransportPage() {
  return (
    <>
      <PageHero eyebrow="Our transport" title="Travel in comfort" image="train" />
      <Band>
        <Heading title="Vehicle options" intro="Availability and exact models are confirmed with your quotation." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v) => (
            <div key={v.name} className="rounded-2xl border border-stone-200 p-6 shadow-sm">
              <Car className="h-8 w-8 text-[#993A24]" />
              <h3 className="mt-3 font-serif text-lg font-bold">{v.name}</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">{v.seats}</p>
              <p className="mt-2 text-sm text-stone-600">{v.description}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band className="bg-stone-50">
        <Heading title="With every transfer" />
        <CheckList items={["English-speaking chauffeur-guide", "Airport pick-up and drop-off", "Air-conditioned vehicle", "Flexible stops along the way"]} />
      </Band>
      <CtaBand />
    </>
  );
}
