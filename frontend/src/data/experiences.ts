import type { ImageKey } from "./images";

export interface Experience {
  title: string;
  description: string;
  where: string;
  image?: ImageKey;
}

export const activities: Experience[] = [
  { title: "Wildlife safaris", description: "Private jeep safaris for elephants, leopards and birds.", where: "Yala, Minneriya, Wilpattu", image: "leopard" },
  { title: "Heritage exploration", description: "Guided visits to ancient capitals, fortresses and temples.", where: "Sigiriya, Anuradhapura, Kandy", image: "frescoes" },
  { title: "Scenic rail journeys", description: "Ride through tea estates, tunnels and viaducts.", where: "Kandy to Ella", image: "train" },
  { title: "Beach and water sports", description: "Swimming, surfing, snorkelling and seasonal whale watching.", where: "Mirissa, Arugam Bay, Trincomalee", image: "surfAerial" },
  { title: "Hiking and nature walks", description: "Plateau walks, peak climbs and cloud-forest trails.", where: "Horton Plains, Ella, Knuckles", image: "deer" },
  { title: "Birdwatching", description: "Guided walks and drives to look for peafowl, waterbirds and forest species.", where: "National parks and wetlands", image: "peacocks" },
  { title: "Festivals and culture", description: "Time your visit for processions, traditional dance and drumming.", where: "Kandy Esala Perahera, July or August", image: "perahera" },
  { title: "Diving and snorkelling", description: "Reef trips and dives with local operators, in the right season for each coast.", where: "Trincomalee, Hikkaduwa", image: "divers" },
  { title: "Cookery and village life", description: "Market visits, home-style cooking and rural walks.", where: "Sigiriya, Kandy, Galle", image: "riceSpread" },
  { title: "Ayurveda and wellness", description: "Consultations, traditional therapies, yoga and meditation.", where: "Coast and hill country", image: "spices" },
  { title: "Academic and community trips", description: "Study tours and social contribution programmes designed with a purpose.", where: "Island-wide" },
];

export const vehicles = [
  { name: "Private sedan", seats: "1–2 guests", description: "Air-conditioned car for couples and solo travellers." },
  { name: "SUV", seats: "2–3 guests", description: "Extra comfort and luggage space for longer routes." },
  { name: "Passenger van", seats: "4–8 guests", description: "Ideal for families and small groups." },
  { name: "Mini coach", seats: "9–25 guests", description: "For study tours and larger parties." },
];

/** Add genuine, permission-given guest reviews here. */
export const reviews: { name: string; country: string; trip: string; quote: string }[] = [];
