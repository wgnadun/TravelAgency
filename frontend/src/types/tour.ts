export type TourCategory =
  | "Wildlife & Safari"
  | "Heritage & Culture"
  | "Tea Country & Scenic Rail"
  | "Pristine Coast & Marine"
  | "Ayurveda & Wellness"
  | "Luxury Signature"
  | "Food & Spices"
  | "Adventure"
  | "Family"
  | "Honeymoon";

export interface TourCardData {
  id: string;
  slug: string;
  title: string;
  category: TourCategory;
  durationDays: number;
  durationNights: number;
  startingPriceUsd?: number;
  overview: string;
  highlights: string[];
  imageUrl?: string;
  isFeatured?: boolean;
}
