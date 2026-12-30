import type { ImageKey } from "./images";

export interface Experience {
  title: string;
  description: string;
  where: string;
  slug: string;
  duration: string;
  advice: string;
  place: string;
  image?: ImageKey;
}

export const activities: Experience[] = [
  {
    slug: "safaris", title: "Wildlife safaris", description: "Private jeep safaris for elephants, leopards and birds.", where: "Yala, Minneriya, Wilpattu", image: "leopard",
    duration: "Early morning or late afternoon", place: "yala",
    advice: "Choose a park to suit the route, then agree a quiet approach to sightings with your jeep driver. Ask whether entrance tickets and a private jeep are in the quote.",
  },
  {
    slug: "heritage", title: "Heritage exploration", description: "Guided visits to ancient capitals, fortresses and temples.", where: "Sigiriya, Anuradhapura, Kandy", image: "frescoes",
    duration: "Half or full day", place: "sigiriya",
    advice: "Pair one early visit with a shaded break. Tell us whether you prefer the climb at Sigiriya or a gentler walk through the gardens.",
  },
  {
    slug: "scenic-rail", title: "Scenic rail journeys", description: "Ride through tea estates, tunnels and viaducts.", where: "Kandy to Ella", image: "train",
    duration: "Half or full day", place: "ella",
    advice: "Choose a section of the hill line and meet your driver again at the other end. Reserved seating depends on availability and we can discuss a road alternative.",
  },
  {
    slug: "surfing", title: "Beach and water sports", description: "Swimming, surfing, snorkelling and seasonal whale watching.", where: "Mirissa, Arugam Bay, Trincomalee", image: "surfAerial",
    duration: "One session or a beach day", place: "arugam-bay",
    advice: "Tell us your experience level. We’ll suggest a coast and discuss the conditions, instruction and board hire for your dates.",
  },
  {
    slug: "hiking", title: "Hiking and nature walks", description: "Plateau walks, peak climbs and cloud-forest trails.", where: "Horton Plains, Ella, Knuckles", image: "deer",
    duration: "Half or full day", place: "ella",
    advice: "Choose a ridge walk or a longer plateau trail. Share your walking pace and any concerns about steep steps when enquiring.",
  },
  {
    slug: "birdwatching", title: "Birdwatching", description: "Guided walks and drives to look for peafowl, waterbirds and forest species.", where: "National parks and wetlands", image: "peacocks",
    duration: "Early morning", place: "udawalawe",
    advice: "Bring binoculars for a slow walk or drive around the water’s edge. Tell us which habitats you want to explore.",
  },
  {
    slug: "festivals", title: "Festivals and culture", description: "Time your visit for processions, traditional dance and drumming.", where: "Kandy Esala Perahera, July or August", image: "perahera",
    duration: "Evening", place: "kandy",
    advice: "Plan extra time for street closures and ask about viewing arrangements. We check the procession calendar before building a visit around it.",
  },
  {
    slug: "snorkelling", title: "Diving and snorkelling", description: "Reef trips and dives with local operators, in the right season for each coast.", where: "Trincomalee, Hikkaduwa", image: "divers",
    duration: "Half day", place: "trincomalee",
    advice: "Choose a reef outing or discuss a dive with an operator. Ask about equipment, experience requirements, sea conditions and park fees.",
  },
  {
    slug: "cooking", title: "Cookery and village life", description: "Market visits, home-style cooking and rural walks.", where: "Sigiriya, Kandy, Galle", image: "riceSpread",
    duration: "Half day", place: "matale",
    advice: "Shop for seasonal vegetables, smell the difference between two curry powders and grate coconut for a shared meal. Mention allergies and preferences in advance.",
  },
  {
    slug: "wellness", title: "Ayurveda and wellness", description: "Consultations, traditional therapies, yoga and meditation.", where: "Coast and hill country", image: "spices",
    duration: "Single visit or longer stay", place: "negombo",
    advice: "Share your preferred setting and pace so we can request a suitable retreat. Discuss individual treatment choices directly with your practitioner.",
  },
  {
    slug: "study-tours", title: "Academic and community trips", description: "Study tours and social contribution programmes designed with a purpose.", where: "Island-wide", image: "colombo",
    duration: "By arrangement", place: "colombo",
    advice: "Send your group size, learning goals and dates. We’ll ask potential hosts about availability, access and suitable ways to take part.",
  },
  {
    slug: "spice-gardens", title: "Spice garden walks", description: "Get to know pepper vines, clove buds and fragrant cardamom.", where: "Matale", image: "spices",
    duration: "Two to three hours", place: "matale",
    advice: "Trace a pepper vine up a living support, compare cloves and cardamom, then ask your host how each is used in a family kitchen. Plants vary by season.",
  },
  {
    slug: "whale-watching", title: "Whale watching", description: "Set out from the south coast with a responsible boat operator in season.", where: "Mirissa", image: "beach",
    duration: "Early morning", place: "mirissa",
    advice: "Ask about boat size, viewing practices and cancellation terms for rough conditions. Keep a spare morning in case a sailing moves. Sightings vary.",
  },
  {
    slug: "lagoon-sailing", title: "Lagoon boat trips", description: "Look for herons and watch fishing boats return to shore.", where: "Negombo", image: "negombo",
    duration: "Half day", place: "negombo",
    advice: "Watch the light change over boats and mangroves. Request a morning birding trip or a late afternoon outing with a local boat operator.",
  },
  {
    slug: "cinnamon", title: "Ceylon cinnamon visits", description: "Meet a grower and learn how bark becomes a cinnamon quill.", where: "Galle district", image: "quills",
    duration: "Half day", place: "galle",
    advice: "Look inside the many layers of a cinnamon quill. Ask to see the peeling process at a working garden when the harvest and hosts allow.",
  },
];

export const vehicles = [
  { name: "Private sedan", seats: "1–2 guests", description: "Air-conditioned car for couples and solo travellers." },
  { name: "SUV", seats: "2–3 guests", description: "Extra comfort and luggage space for longer routes." },
  { name: "Passenger van", seats: "4–8 guests", description: "Ideal for families and small groups." },
  { name: "Mini coach", seats: "9–25 guests", description: "For study tours and larger parties." },
];
