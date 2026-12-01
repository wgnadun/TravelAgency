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
      <PageHero eyebrow="Why us" title="Local knowledge, personal service." image="deer" />
      <Band>
        <div className="grid gap-5 sm:grid-cols-2">
          {VALUE_PROPOSITIONS.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#F6E1D3] bg-[#FDF6F0] p-6">
              <h2 className="font-serif text-xl font-bold text-stone-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Band>
      <CtaBand />
    </>
  );
}
