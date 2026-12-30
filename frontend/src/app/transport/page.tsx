import Link from "next/link";
import type { Metadata } from "next";
import { Car } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, CtaBand, Heading, primaryLink } from "@/components/common/blocks";
import { vehicles } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Our Transport",
  description: "Private, air-conditioned vehicles with chauffeur-guides across Sri Lanka.",
};

export default function TransportPage() {
  return (
    <>
      <PageHero title="Travel in comfort" image="colombo" />
      <Band>
        <Heading title="Vehicle options" intro="Availability and exact models are confirmed with your quotation." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v) => (
            <div key={v.name} className="rounded-2xl border border-stone-200 p-6 shadow-sm">
              <Car className="h-8 w-8 text-brand-700" />
              <h3 className="mt-3 font-display text-lg font-medium">{v.name}</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">{v.seats}</p>
              <p className="mt-2 text-sm text-stone-600">{v.description}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band className="bg-stone-50">
        <Heading title="Plan your transfer" />
        <CheckList items={["Share your flight and hotel details", "Tell us about large bags, surfboards and child seats", "Check the vehicle and seating plan", "Confirm the meeting point and agreed stops"]} />
        <Link className={primaryLink + " mt-8"} href="/airport-transfers">Request a transfer</Link>
      </Band>
      <CtaBand />
    </>
  );
}
