export interface Review {
  name: string;
  country: string;
  trip: string;
  quote: string;
  rating?: number;
  source?: string;
  travelled?: string;
}

// Publish only genuine reviews for which the guest has given permission.
export const reviews: Review[] = [];
export const getReviews = () => reviews;
