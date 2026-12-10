export interface Review {
  name: string;
  country: string;
  trip: string;
  quote: string;
  /** 1 to 5. Leave out if the guest did not give a rating. */
  rating?: number;
  /** Set only on placeholder entries below. */
  sample?: boolean;
}

/**
 * Add genuine guest reviews here, and only with the guest's permission.
 * Use their own words, their real first name and country, and the trip they took.
 */
export const reviews: Review[] = [];

/** Shown only while developing, so the layout can be judged. Never shown on the live site. */
const samples: Review[] = [
  {
    name: "Sample guest",
    country: "Country",
    trip: "Trip name",
    rating: 5,
    sample: true,
    quote: "This is placeholder text that shows how a real guest review will look. Add genuine reviews to src/data/reviews.ts and these samples disappear.",
  },
  {
    name: "Sample guest",
    country: "Country",
    trip: "Another trip",
    rating: 5,
    sample: true,
    quote: "A second placeholder. Longer reviews wrap onto several lines, and every card in the row grows to the same height so the layout stays tidy.",
  },
  {
    name: "Sample guest",
    country: "Country",
    trip: "A third trip",
    rating: 4,
    sample: true,
    quote: "A third placeholder. Real reviews should always be quoted exactly as the guest wrote them.",
  },
  {
    name: "Sample guest",
    country: "Country",
    trip: "A fourth trip",
    rating: 5,
    sample: true,
    quote: "A fourth placeholder, so the slideshow has something to move to.",
  },
];

export function getReviews(): Review[] {
  if (reviews.length > 0) return reviews;
  return process.env.NODE_ENV === "production" ? [] : samples;
}
