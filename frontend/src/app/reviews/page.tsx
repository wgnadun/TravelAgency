import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/common/page-hero";
import { Band, CtaBand, primaryLink } from "@/components/common/blocks";
import { reviews } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Guest Testimonials",
  description: "What our guests say about travelling with us.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="Guest testimonials" image="beach" />
      <Band>
        {reviews.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <p className="text-stone-600">We have not published any guest reviews yet. Travelled with us? We would love to hear about your trip.</p>
            <Link href="/contact?interest=Guest%20feedback" className={`${primaryLink} mt-6`}>Share your experience</Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {reviews.map((r) => (
              <figure key={r.name + r.trip} className="rounded-2xl border border-stone-200 p-6">
                <blockquote className="text-stone-700">“{r.quote}”</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">{r.name}, {r.country} · {r.trip}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </Band>
      <CtaBand />
    </>
  );
}
