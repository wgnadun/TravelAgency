import type { ImageKey } from "./images";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image?: ImageKey;
  sections: { heading: string; body: string }[];
}

export const posts: Post[] = [
  {
    slug: "best-time-to-visit-sri-lanka",
    title: "When is the best time to visit Sri Lanka?",
    excerpt: "Two monsoons mean there is nearly always a sunnier side of the island.",
    category: "Planning",
    image: "beach",
    sections: [
      { heading: "Two monsoons, two seasons", body: "The south-west monsoon mainly affects the west and south coasts from about May to September. The north-east monsoon mainly affects the north and east from about December to February." },
      { heading: "December to April", body: "This is the favoured window for the south and west coasts and, from January, the Cultural Triangle and the hill country." },
      { heading: "May to September", body: "Head east. Trincomalee and Arugam Bay are at their best, and the elephant gathering at Minneriya usually builds during these months." },
    ],
  },
  {
    slug: "hill-country-train-guide",
    title: "Riding the hill-country train",
    excerpt: "How to plan the scenic rail journey through the tea estates.",
    category: "Experiences",
    image: "train",
    sections: [
      { heading: "The route", body: "The main line climbs from Colombo through the hills to Nanu Oya (for Nuwara Eliya), Ella and Badulla, with a branch to Kandy. The stretch between Nanu Oya and Ella is especially popular." },
      { heading: "Booking", body: "Reserved seats sell out quickly in high season, so plan ahead. Timetables and services can change, so check before you travel." },
      { heading: "Comfort tips", body: "Carry water, snacks and a light layer. Keep inside the carriage while the train is moving." },
    ],
  },
  {
    slug: "responsible-wildlife-safari",
    title: "How to enjoy a responsible safari",
    excerpt: "Small choices that protect Sri Lanka's wildlife and improve your sightings.",
    category: "Wildlife",
    image: "elephantsPlaying",
    sections: [
      { heading: "Keep your distance", body: "Ask your driver not to crowd or chase animals. A calm vehicle usually sees more natural behaviour." },
      { heading: "Stay quiet and stay inside", body: "Remain in the jeep, keep voices low and never feed wildlife." },
      { heading: "Pick your moment", body: "Early morning and late afternoon are usually the most active times." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
