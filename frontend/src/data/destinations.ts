import type { Region } from "@/types";
import type { ImageKey } from "./images";

export interface Destination {
  slug: string;
  name: string;
  region: Region;
  tagline: string;
  description: string;
  highlights: string[];
  bestTime: string;
  /** Suggested length of stay. */
  stay: string;
  idealFor: string[];
  province: string;
  district: string;
  lat: number;
  lon: number;
  image?: ImageKey;
}

export const destinations: Destination[] = [
  {
    slug: "sigiriya",
    district: "Matale",
    province: "Central",
    stay: "2 nights",
    idealFor: ["History", "Views"],
    lat: 7.957,
    lon: 80.76,
    name: "Sigiriya",
    region: "Cultural Triangle",
    tagline: "The Lion Rock fortress",
    description:
      "A fifth-century royal citadel built on a granite column that rises about 200 metres above the plains. Water gardens, ancient frescoes and the Lion's Paw gateway lead to the summit ruins.",
    highlights: ["Climb Sigiriya Rock early in the morning", "Pidurangala Rock viewpoint", "Dambulla Cave Temple", "Village walk and local lunch"],
    bestTime: "January to April",
    image: "sigiriya",
  },
  {
    slug: "kandy",
    district: "Kandy",
    province: "Central",
    stay: "1–2 nights",
    idealFor: ["Culture", "Temples"],
    lat: 7.291,
    lon: 80.634,
    name: "Kandy",
    region: "Hill Country",
    tagline: "The last royal capital",
    description:
      "A lakeside city ringed by hills and home to the Temple of the Sacred Tooth Relic, one of the most important Buddhist sites in the world. Each July or August the city holds the Esala Perahera procession.",
    highlights: ["Temple of the Sacred Tooth Relic", "Peradeniya Royal Botanic Gardens", "Kandyan dance performance", "Kandy Lake walk"],
    bestTime: "January to April",
    image: "perahera",
  },
  {
    slug: "ella",
    district: "Badulla",
    province: "Uva",
    stay: "2 nights",
    idealFor: ["Hiking", "Scenery"],
    lat: 6.867,
    lon: 81.047,
    name: "Ella",
    region: "Hill Country",
    tagline: "Tea slopes and the Nine Arch Bridge",
    description:
      "A small highland town with cool air, tea estates and some of the island's best short hikes. The scenic rail line through the hills is a highlight in itself.",
    highlights: ["Nine Arch Bridge", "Little Adam's Peak", "Ella Rock hike", "Scenic hill-country train"],
    bestTime: "January to March",
    image: "train",
  },
  {
    slug: "nuwara-eliya",
    district: "Nuwara Eliya",
    province: "Central",
    stay: "1–2 nights",
    idealFor: ["Tea", "Cool climate"],
    lat: 6.95,
    lon: 80.789,
    name: "Nuwara Eliya",
    region: "Hill Country",
    tagline: "Tea country and Horton Plains",
    description:
      "A cool highland town surrounded by tea plantations and colonial-era buildings. It is the usual base for early-morning walks on the Horton Plains plateau.",
    highlights: ["Tea factory visit and tasting", "Horton Plains and World's End", "Gregory Lake", "Colonial town walk"],
    bestTime: "February to April",
    image: "deer",
  },
  {
    slug: "galle",
    district: "Galle",
    province: "Southern",
    stay: "1–2 nights",
    idealFor: ["Heritage", "Strolling"],
    lat: 6.032,
    lon: 80.217,
    name: "Galle",
    region: "Southern Coast",
    tagline: "A living Dutch fort",
    description:
      "A walled UNESCO World Heritage town of Dutch-era streets, cafés and galleries, with the Indian Ocean close on most sides.",
    highlights: ["Sunset walk on the ramparts", "Galle Lighthouse", "Boutique and craft shopping", "Nearby south-coast beaches"],
    bestTime: "December to April",
    image: "galleFort",
  },
  {
    slug: "mirissa",
    district: "Matara",
    province: "Southern",
    stay: "2–3 nights",
    idealFor: ["Beach", "Whale watching"],
    lat: 5.948,
    lon: 80.458,
    name: "Mirissa",
    region: "Southern Coast",
    tagline: "Beaches and whale watching",
    description:
      "A relaxed crescent bay on the south coast, known for swimming, surfing and boat trips to see blue whales in season.",
    highlights: ["Whale watching", "Coconut Tree Hill", "Surf lessons", "Beachfront dining"],
    bestTime: "December to April",
    image: "beach",
  },
  {
    slug: "yala",
    district: "Hambantota",
    province: "Southern",
    stay: "1–2 nights",
    idealFor: ["Safari", "Birdlife"],
    lat: 6.373,
    lon: 81.502,
    name: "Yala National Park",
    region: "Wilds & National Parks",
    tagline: "Leopard country",
    description:
      "The island's best-known national park, with scrub jungle, lagoons and rocky outcrops that shelter leopards, elephants, sloth bears and many bird species.",
    highlights: ["Morning or evening jeep safari", "Leopard tracking", "Birdwatching at the lagoons", "Safari-camp stays"],
    bestTime: "February to July",
    image: "leopard",
  },
  {
    slug: "minneriya",
    district: "Polonnaruwa",
    province: "North Central",
    stay: "1 night",
    idealFor: ["Elephants", "Safari"],
    lat: 8.034,
    lon: 80.9,
    name: "Minneriya",
    region: "Wilds & National Parks",
    tagline: "The elephant gathering",
    description:
      "In the dry season, large herds of wild elephants come together around the Minneriya reservoir to feed on fresh grass.",
    highlights: ["Elephant-focused jeep safari", "Reservoir birdlife", "Easy pairing with Sigiriya"],
    bestTime: "July to October",
    image: "elephantFamily",
  },
  {
    slug: "trincomalee",
    district: "Trincomalee",
    province: "Eastern",
    stay: "3 nights",
    idealFor: ["Beach", "Snorkelling"],
    lat: 8.587,
    lon: 81.215,
    name: "Trincomalee",
    region: "Eastern Coast",
    tagline: "East-coast calm",
    description:
      "A natural harbour city with long pale beaches at Nilaveli and Uppuveli, at its best while the south-west has its monsoon.",
    highlights: ["Pigeon Island snorkelling", "Koneswaram Temple", "Nilaveli Beach"],
    bestTime: "May to September",
    image: "reef",
  },
  {
    slug: "colombo",
    district: "Colombo",
    province: "Western",
    stay: "1 night",
    idealFor: ["City life", "Food"],
    lat: 6.927,
    lon: 79.861,
    name: "Colombo",
    region: "Western Coast & Colombo",
    tagline: "The commercial capital",
    description:
      "A busy port city mixing temples, colonial architecture, markets and a lively food scene, within reach of the international airport.",
    highlights: ["Gangaramaya Temple", "Pettah market", "Galle Face Green", "City food tour"],
    bestTime: "January to March",
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
