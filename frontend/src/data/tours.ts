import type { TourCategory } from "@/types";
import type { ImageKey } from "./images";

export interface TourPackage {
  slug: string;
  title: string;
  category: TourCategory;
  durationDays: number;
  overview: string;
  highlights: string[];
  itinerary: { label: string; title: string; detail: string }[];
  image?: ImageKey;
  isFeatured?: boolean;
}

const days = (list: [string, string][]) =>
  list.map(([title, detail], i) => ({ label: `Day ${i + 1}`, title, detail }));

export const packages: TourPackage[] = [
  {
    slug: "classic-ceylon",
    title: "Classic Ceylon",
    category: "Heritage & Culture",
    durationDays: 8,
    overview: "Ancient capitals, sacred Kandy, tea country and the south coast in one balanced first visit.",
    highlights: ["Sigiriya Rock Fortress", "Temple of the Tooth", "Tea estate visit", "Galle Fort"],
    image: "sigiriya",
    isFeatured: true,
    itinerary: days([
      ["Arrival and transfer to Sigiriya", "Meet your chauffeur-guide at the airport and drive to the Cultural Triangle."],
      ["Sigiriya and Dambulla", "Climb the Lion Rock in the morning and visit the Dambulla cave temples."],
      ["Sigiriya to Kandy", "Stop at a spice garden on the way, then visit the Temple of the Tooth."],
      ["Kandy to Nuwara Eliya", "Drive up through tea country with a factory tour and tasting."],
      ["Nuwara Eliya to Yala", "Descend past waterfalls to the southern dry zone."],
      ["Safari and on to Galle", "Early jeep safari, then follow the coast west."],
      ["Galle at leisure", "Walk the fort or relax on the beach."],
      ["Departure", "Transfer to the airport via the expressway."],
    ]),
  },
  {
    slug: "wild-sri-lanka",
    title: "Wild Sri Lanka Safari",
    category: "Wildlife & Safari",
    durationDays: 7,
    overview: "Elephants, leopards and marine life across some of the island's finest wild places.",
    highlights: ["Minneriya elephant safari", "Yala leopard safari", "Whale watching in season"],
    image: "elephantsPlaying",
    isFeatured: true,
    itinerary: days([
      ["Arrival and transfer to Sigiriya", "Settle in near the forest."],
      ["Minneriya safari", "Afternoon jeep safari to look for elephant herds."],
      ["Second park safari", "Wilpattu or Kaudulla, chosen according to season and sightings."],
      ["Journey south", "A long, scenic drive to the Yala region."],
      ["Yala National Park", "Morning and evening safaris."],
      ["Yala to Mirissa", "Move to the coast and relax."],
      ["Whale watching and departure", "Seasonal morning boat trip, then transfer to the airport."],
    ]),
  },
  {
    slug: "tea-country-rail",
    title: "Tea Country by Rail",
    category: "Tea Country & Scenic Rail",
    durationDays: 5,
    overview: "Misty hills, plantation stays and the famous highland railway to Ella.",
    highlights: ["Scenic train ride", "Nine Arch Bridge", "Horton Plains walk", "Tea tasting"],
    image: "train",
    isFeatured: true,
    itinerary: days([
      ["Arrival and transfer to Kandy", "Evening by the lake."],
      ["Kandy to Nuwara Eliya", "Tea estates and a factory visit."],
      ["Horton Plains", "Early walk to World's End."],
      ["Train to Ella", "Ride through the hills, then visit the Nine Arch Bridge."],
      ["Departure", "Drive back to Colombo or the airport."],
    ]),
  },
  {
    slug: "southern-coast-escape",
    title: "Southern Coast Escape",
    category: "Pristine Coast & Marine",
    durationDays: 6,
    overview: "Slow days between Galle's fort streets and the beaches of Mirissa and Tangalle.",
    highlights: ["Galle Fort walk", "Mirissa beach", "Seasonal whale watching", "Turtle conservation visit"],
    image: "stiltFishermen",
    itinerary: days([
      ["Arrival and transfer to Galle", "Check in inside or near the fort."],
      ["Galle", "Guided heritage walk and sunset on the ramparts."],
      ["Mirissa", "Move along the coast."],
      ["Ocean day", "Whale watching in season, or surfing and swimming."],
      ["Tangalle", "Quiet beaches and time to unwind."],
      ["Departure", "Transfer to the airport."],
    ]),
  },
  {
    slug: "ayurveda-retreat",
    title: "Ayurveda Wellness Retreat",
    category: "Ayurveda & Wellness",
    durationDays: 10,
    overview: "A restful stay built around Ayurvedic consultations, treatments, yoga and nourishing food.",
    highlights: ["Practitioner consultation", "Daily treatments", "Yoga and meditation", "Gentle excursions"],
    image: "spices",
    itinerary: [
      { label: "Day 1", title: "Arrival", detail: "Transfer to your retreat." },
      { label: "Day 2", title: "Consultation", detail: "Meet the Ayurvedic practitioner and agree a programme." },
      { label: "Days 3–8", title: "Treatment programme", detail: "Daily therapies, yoga and rest." },
      { label: "Day 9", title: "Review", detail: "Closing consultation and advice to take home." },
      { label: "Day 10", title: "Departure", detail: "Transfer to the airport." },
    ],
  },
  {
    slug: "grand-island-journey",
    title: "Grand Island Journey",
    category: "Luxury Signature",
    durationDays: 14,
    overview: "Our most complete route: culture, hills, wildlife and coast at an unhurried pace.",
    highlights: ["Cultural Triangle", "Hill-country train", "Yala safari", "Beach finale"],
    image: "deer",
    itinerary: [
      { label: "Days 1–2", title: "Negombo", detail: "Arrive and recover by the sea." },
      { label: "Days 3–5", title: "Cultural Triangle", detail: "Sigiriya, Polonnaruwa and Dambulla." },
      { label: "Days 6–7", title: "Kandy", detail: "Temple, gardens and dance." },
      { label: "Days 8–10", title: "Tea country and Ella", detail: "Estates, train journey and hikes." },
      { label: "Day 11", title: "Yala", detail: "Jeep safari." },
      { label: "Days 12–13", title: "South coast", detail: "Galle and the beaches." },
      { label: "Day 14", title: "Departure", detail: "Transfer to the airport." },
    ],
  },
];

export interface DayTour {
  title: string;
  from: string;
  duration: string;
  overview: string;
  image?: ImageKey;
}

export const dayTours: DayTour[] = [
  { title: "Sigiriya & Dambulla", from: "Kandy", duration: "Full day", overview: "Climb the Lion Rock, explore the painted cave temples and stop for a village lunch.", image: "sigiriya" },
  { title: "Galle Fort & South Coast", from: "Colombo", duration: "Full day", overview: "Take the expressway to Galle for a fort walk, the lighthouse and time by the sea.", image: "galleFort" },
  { title: "Kandy Heritage Day", from: "Colombo", duration: "Full day", overview: "Visit the Temple of the Tooth, Peradeniya gardens and Kandy Lake. The Perahera pictured is held in July or August.", image: "perahera" },
  { title: "Colombo City Tour", from: "Colombo", duration: "Half day", overview: "Temples, Pettah market, colonial quarters and Galle Face Green." },
  { title: "Minneriya Elephant Safari", from: "Sigiriya", duration: "Half day", overview: "An afternoon private jeep safari to watch wild elephant herds and birdlife.", image: "elephantFamily" },
  { title: "Ella Highlights", from: "Ella", duration: "Full day", overview: "Nine Arch Bridge, Little Adam's Peak and a tea estate.", image: "train" },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);
