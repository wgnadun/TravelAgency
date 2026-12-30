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
    slug: "spice-markets",
    title: "A cook’s walk through Sri Lanka’s spice markets",
    excerpt: "What to smell, taste and ask for on a first visit to the spice stalls.",
    category: "Food & spices",
    image: "spices",
    sections: [
      { heading: "Start with a cinnamon quill", body: "Look at the cut end. A Ceylon cinnamon quill is built from many fine layers. Ask the vendor to show you a broken piece and smell the delicate sweetness of the bark." },
      { heading: "Ask for two curry powders", body: "Compare the colour and scent of roasted and unroasted blends. Ask which one the cook would use for a pumpkin curry and how they season a darker meat curry." },
      { heading: "Meet the growers", body: "Pair your market morning with a Matale garden visit on the road from Kandy to Dambulla. Look for pepper berries on a vine and ask how a nutmeg fruit gives a kitchen two different spices." },
    ],
  },
  {
    slug: "trip-costs",
    title: "What goes into a Sri Lanka holiday quote?",
    excerpt: "Compare rooms, transfers and experiences on the same terms.",
    category: "Planning",
    image: "colombo",
    sections: [
      { heading: "Start with the rooming plan", body: "Give the number of travellers, children’s ages and how many rooms you need. Ask for a quote for the whole party and check the currency, travel dates and how long the offer lasts." },
      { heading: "Read the smaller lines", body: "Check whether park tickets, a private jeep, local guides, rail reservations and meals appear as separate costs. Ask what would change if you moved your dates." },
      { heading: "Spend time where it counts", body: "A second night in one place can replace a long transfer with a quiet morning. Tell your planner whether you would spend more on a special stay, a wildlife drive or a cooking class." },
    ],
  },
  {
    slug: "family-trip",
    title: "A first family holiday in Sri Lanka",
    excerpt: "Build a trip with time for elephants, cooking and unhurried beach days.",
    category: "Families",
    image: "elephantFamily",
    sections: [
      { heading: "Keep the first drive short", body: "After a late flight, stay in Negombo before setting off. Share children’s ages and luggage needs when arranging a vehicle and confirm any child seats." },
      { heading: "Choose one outing each day", body: "Pair the fort walls in Galle with a quiet afternoon. Ask a host to show the family how to roll coconut roti or choose a short jeep loop in Udawalawe." },
      { heading: "Leave a spare morning", body: "Weather can change a beach plan. Keep a free morning to revisit a favourite spot or spend longer at the pool." },
    ],
  },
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
