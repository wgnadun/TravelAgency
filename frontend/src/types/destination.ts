export type Region =
  | "Cultural Triangle"
  | "Hill Country"
  | "Northern Peninsula"
  | "Southern Coast"
  | "Eastern Coast"
  | "Wilds & National Parks"
  | "Western Coast & Colombo";

export interface DestinationCardData {
  id: string;
  slug: string;
  name: string;
  region: Region;
  tagline: string;
  imageUrl?: string;
  toursCount?: number;
}
