import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { Band, CtaBand } from "@/components/common/blocks";
import { VALUE_PROPOSITIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Why Travel With Us",
  description: "Tailor-made itineraries, private chauffeur-guides, handpicked stays and in-country support.",
};

export default function WhyUsPage() {
  return (
    <>
      <PageHero title="Local knowledge, personal service." image="deer" />
      <Band>
        <div className="grid gap-5 sm:grid-cols-2">
          {VALUE_PROPOSITIONS.map((item) => (
            <div key={item.title} className="rounded-2xl border border-brand-100 bg-sand p-6">
              <h2 className="font-display text-xl font-medium text-stone-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Band>
      <CtaBand />
    </>
  );
}
