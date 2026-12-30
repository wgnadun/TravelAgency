import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/common/page-hero";
import { Band, CtaBand, primaryLink } from "@/components/common/blocks";
import { ReviewCard } from "@/components/home/testimonials";
import { getReviews } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Guest Testimonials",
  description: "What our guests say about travelling with us.",
};

export default function ReviewsPage() {
  const reviews = getReviews();

  return (
    <>
      <PageHero title="Guest testimonials" image="beach" />
      <Band>
        {reviews.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <p className="text-stone-600">Travelled with Ceylon Asiri? Tell us about the places, people and meals you remember most. We’ll ask your permission before publishing any part of your story.</p>
            <Link href="/contact?interest=Guest%20feedback" className={`${primaryLink} mt-6`}>Share your experience</Link>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <li key={i}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        )}
      </Band>
      <CtaBand />
    </>
  );
}
