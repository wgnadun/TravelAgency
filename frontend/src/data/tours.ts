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
  route: string[];
  bestTime: string;
  pace: string;
  stays: string;
  isFeatured?: boolean;
}

const days = (list: [string, string][]) =>
  list.map(([title, detail], i) => ({ label: `Day ${i + 1}`, title, detail }));

export const packages: TourPackage[] = [
  {
    slug: "classic-ceylon",
    title: "Classic Ceylon",
    category: "Heritage & Culture",
    route: ["sigiriya", "dambulla", "matale", "kandy", "nuwara-eliya", "yala", "galle"],
    bestTime: "February to April",
    pace: "Steps, an early safari and several driving days",
    stays: "Garden lodges, a hill hotel and a fort guesthouse",
    durationDays: 8,
    overview: "Ancient capitals, sacred Kandy, tea country and the south coast in one balanced first visit.",
    highlights: ["Sigiriya Rock Fortress", "Temple of the Tooth", "Tea estate visit", "Galle Fort"],
    image: "sigiriya",
    isFeatured: true,
    itinerary: days([
      ["Arrival and transfer to Sigiriya", "Meet your chauffeur-guide at the airport and drive to the Cultural Triangle."],
      ["Sigiriya and Dambulla", "Climb the Lion Rock in the morning and visit the Dambulla cave temples."],
      ["Sigiriya to Kandy", "Follow pepper vines through a Matale spice garden, then continue to Kandy for the Temple of the Tooth."],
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
    route: ["sigiriya", "minneriya", "yala", "mirissa"],
    bestTime: "February to April for the south coast",
    pace: "Early starts and rough jeep tracks",
    stays: "Safari lodges and a beach hotel",
    durationDays: 7,
    overview: "Elephants, leopards and marine life across some of the island's finest wild places.",
    highlights: ["Minneriya elephant safari", "Yala leopard safari", "Whale watching in season"],
    image: "elephantsPlaying",
    isFeatured: true,
    itinerary: days([
      ["Arrival and transfer to Sigiriya", "Settle in near the forest."],
      ["Minneriya safari", "Afternoon jeep safari to look for elephant herds."],
      ["Second park safari", "Wilpattu or Kaudulla, chosen according to season and sightings."],
      ["Journey south", "Set aside the day for the drive south, with breaks for lunch and tea. Spend the night near the park entrance."],
      ["Yala National Park", "Morning and evening safaris."],
      ["Yala to Mirissa", "Head west to Mirissa. Walk along the bay before dinner and check the sea forecast for tomorrow."],
      ["Whale watching and departure", "Seasonal morning boat trip, then transfer to the airport."],
    ]),
  },
  {
    slug: "tea-country-rail",
    title: "Tea Country by Rail",
    category: "Tea Country & Scenic Rail",
    route: ["kandy", "nuwara-eliya", "ella"],
    bestTime: "January to March",
    pace: "Early starts, hikes and rail travel",
    stays: "Tea bungalow and hillside guesthouse",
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
    route: ["galle", "mirissa"],
    bestTime: "December to April",
    pace: "Easy coastal walks and free afternoons",
    stays: "Fort guesthouse and small beach resorts",
    durationDays: 6,
    overview: "Slow days between Galle's fort streets and the beaches of Mirissa and Tangalle.",
    highlights: ["Galle Fort walk", "Mirissa beach", "Seasonal whale watching", "Tangalle beaches"],
    image: "stiltFishermen",
    itinerary: days([
      ["Arrival and transfer to Galle", "Check in inside or near the fort."],
      ["Galle", "Guided heritage walk and sunset on the ramparts."],
      ["Mirissa", "Follow the coast to Mirissa and try a peppery fish curry for lunch."],
      ["Ocean day", "Whale watching in season, or surfing and swimming."],
      ["Tangalle", "Quiet beaches and time to unwind."],
      ["Departure", "Transfer to the airport."],
    ]),
  },
  {
    slug: "ayurveda-retreat",
    title: "Ayurveda Wellness Retreat",
    category: "Ayurveda & Wellness",
    route: ["negombo"],
    bestTime: "Year round by arrangement",
    pace: "One base with gentle excursions",
    stays: "A coastal retreat near Negombo, subject to programme availability",
    durationDays: 10,
    overview: "A restful stay built around Ayurvedic consultations, treatments, yoga and nourishing food.",
    highlights: ["Practitioner consultation", "Daily treatments", "Yoga and meditation", "Gentle excursions"],
    image: "beach",
    itinerary: [
      { label: "Day 1", title: "Arrival", detail: "Settle into a coastal retreat near Negombo." },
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
    route: ["negombo", "sigiriya", "polonnaruwa", "dambulla", "kandy", "nuwara-eliya", "ella", "yala", "galle"],
    bestTime: "February to March",
    pace: "Unhurried stays with optional hikes",
    stays: "Tea bungalow, safari lodge and a coastal villa",
    durationDays: 14,
    overview: "Take two weeks for the old capitals, a highland train ride, a safari and a last stretch of coast.",
    highlights: ["Cultural Triangle", "Hill-country train", "Yala safari", "Beach finale"],
    image: "train",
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
  {
    slug: "ceylon-spice-trail",
    title: "The Ceylon Spice Trail",
    category: "Food & Spices",
    image: "spices",
    overview: "Follow Ceylon cinnamon from bark to quill, pick out pepper on the vine and cook a Sri Lankan lunch in the hills.",
    highlights: ["Pettah spice stalls", "Matale pepper gardens", "Kandy cookery lesson", "Cinnamon peeling near Galle"],
    route: ["colombo", "kandy", "matale", "galle"],
    bestTime: "December to April",
    pace: "Market walks and hands-on cooking",
    stays: "City guesthouse, hillside homestay and a small hotel near the fort",
    durationDays: 5,
    itinerary: days([
      ["Colombo market morning", "Start in Pettah with cardamom pods, cloves and a taste of milk tea. Stay in Colombo, or take an afternoon walk if your flight arrives late."],
      ["Into the hills", "Drive to Kandy and shop for curry leaves and fresh coconut with a local cook. Settle in for two nights."],
      ["Matale’s spice gardens", "Look for pepper spikes and nutmeg fruit on a morning garden walk. Back in Kandy, roast a spice blend and make a coconut curry."],
      ["Cinnamon country", "Leave early for the south coast. Ask to meet a cinnamon peeler near Galle and see how thin layers of bark nest inside one quill. Demonstrations depend on the harvest."],
      ["Galle Fort and departure", "Taste a cinnamon-scented tea inside the fort. Leave time for the expressway transfer or add a night by the sea."]
    ])
  },
  {
    slug: "east-coast-summer",
    title: "East Coast Summer Escape",
    category: "Pristine Coast & Marine",
    image: "reef",
    overview: "Pair the rocks and ruins of the Cultural Triangle with three nights by the sea near Trincomalee.",
    highlights: ["Sigiriya at first light", "Minneriya safari", "Nilaveli Beach", "Pigeon Island snorkelling"],
    route: ["negombo", "sigiriya", "minneriya", "trincomalee"],
    bestTime: "May to September",
    pace: "Easy beach days with an optional climb",
    stays: "Lagoon guesthouse, garden lodge and a beach hotel",
    durationDays: 7,
    itinerary: days([
      ["Negombo", "Meet your driver and rest by the lagoon after your flight."],
      ["Sigiriya", "Head inland and settle into a garden lodge. Take an evening village walk."],
      ["Rock and reservoir", "Climb Sigiriya early. After lunch, look for elephants around Minneriya with a jeep guide."],
      ["Trincomalee", "Drive east to the harbour, then check in near Nilaveli."],
      ["Pigeon Island", "Request a snorkelling trip if sea conditions and permits allow, or spend the morning on shore."],
      ["A day by the bay", "Visit Koneswaram Temple and pick a beach café for a long lunch."],
      ["Return west", "Allow most of the day for the road back to the airport. Add an overnight stop for an early flight."]
    ])
  },
  {
    slug: "sri-lanka-honeymoon",
    title: "A Honeymoon in the Hills & Bays",
    category: "Honeymoon",
    image: "aerialBay",
    overview: "Two nights among the tea slopes, a quiet garden stay and mornings by the ocean for two.",
    highlights: ["Kandy gardens", "Tea estate picnic", "Galle at dusk", "Private beach stay"],
    route: ["kandy", "nuwara-eliya", "galle", "mirissa"],
    bestTime: "January to March",
    pace: "Relaxed, with one long transfer",
    stays: "Boutique garden hotel, tea bungalow and coastal villa",
    durationDays: 7,
    itinerary: days([
      ["Kandy", "Travel from the airport to a quiet garden hotel."],
      ["Peradeniya", "Wander beneath the palms and return for tea overlooking the hills."],
      ["Tea country", "Climb through tea estates to Nuwara Eliya and settle into a bungalow."],
      ["Time together", "Arrange a picnic or a tea tasting and leave the afternoon free."],
      ["Down to Galle", "Set aside the day for the scenic drive south and a sunset walk inside the fort."],
      ["Mirissa", "Enjoy a slow breakfast, swim if conditions suit and ask about a private dinner."],
      ["Departure", "Head to the airport or extend your stay by the bay."]
    ])
  },
  {
    slug: "family-safari",
    title: "Wildlife & Waves for Families",
    category: "Family",
    image: "elephantFamily",
    overview: "Short walks, a jeep ride and sandy afternoons, with time between outings for children to rest.",
    highlights: ["Family cooking lesson", "Udawalawe elephants", "Beach time", "Galle Fort"],
    route: ["negombo", "galle", "mirissa", "udawalawe"],
    bestTime: "December to April",
    pace: "Gentle walks, a bumpy jeep ride and beach time",
    stays: "Family rooms near the beach and a garden lodge",
    durationDays: 8,
    itinerary: days([
      ["Arrival", "Meet your driver at the airport and settle into Negombo."],
      ["South to Galle", "Pause for snacks along the expressway and explore the ramparts before dinner."],
      ["Cook together", "Ask a local host to show the children how to shape coconut roti."],
      ["Mirissa", "Leave the day free to play on the sand."],
      ["Udawalawe", "Travel inland to a lodge and look for birds near the garden."],
      ["Safari morning", "Choose a shorter jeep loop for younger children. Leave the afternoon free."],
      ["Return to the coast", "Stop for a fruit tasting and spend a last evening near Galle."],
      ["Fly home", "Travel to the airport with a break en route."]
    ])
  },
  {
    slug: "northern-peninsula",
    title: "Jaffna & the Ancient North",
    category: "Heritage & Culture",
    image: "jaffna",
    overview: "Travel north past the white domes of Anuradhapura to Jaffna’s temples, markets and island causeways.",
    highlights: ["Ruwanwelisaya", "Jaffna Fort", "Nallur temple", "Northern cooking"],
    route: ["negombo", "anuradhapura", "jaffna"],
    bestTime: "January to April",
    pace: "Level walks and longer drives",
    stays: "Lagoon hotel and family-run town guesthouses",
    durationDays: 7,
    itinerary: days([
      ["Negombo", "Start beside the canal with a walk to the lagoon."],
      ["Anuradhapura", "Drive north and visit Ruwanwelisaya towards evening."],
      ["The old capital", "Explore the monastic ruins with a guide before a quiet afternoon."],
      ["Jaffna", "Cross Elephant Pass and walk the ramparts of Jaffna Fort."],
      ["Nallur and the market", "Visit Nallur temple, then look for palmyrah sweets and a local curry lunch."],
      ["The causeways", "Drive out to the islands before returning south to Anuradhapura."],
      ["Return to the airport", "Stop for lunch on the road to the west coast."]
    ])
  },
  {
    slug: "cultural-triangle",
    title: "Kingdoms of the Cultural Triangle",
    category: "Heritage & Culture",
    image: "polonnaruwa",
    overview: "Take time with Sri Lanka’s ancient capitals, painted caves and living temples.",
    highlights: ["Anuradhapura", "Polonnaruwa by bicycle", "Dambulla caves", "Matale garden"],
    route: ["anuradhapura", "polonnaruwa", "sigiriya", "dambulla", "matale", "kandy"],
    bestTime: "January to April",
    pace: "Stairs and optional cycling",
    stays: "Heritage guesthouse and a forest lodge",
    durationDays: 6,
    itinerary: days([
      ["Ancient capital", "Drive to Anuradhapura for two nights."],
      ["A living pilgrimage", "Follow paths between the sacred bodhi tree and the great stupas."],
      ["Polonnaruwa", "Cycle the palace precinct and visit Gal Vihara, then stay near Sigiriya."],
      ["Lion Rock", "Climb early or walk the water gardens and enjoy a village lunch."],
      ["Caves and cloves", "Visit Dambulla and pause in Matale to smell fresh clove leaves on the way to Kandy."],
      ["Kandy", "Visit the Temple of the Tooth before an afternoon airport transfer."]
    ])
  },
  {
    slug: "surf-the-east",
    title: "Surf Days in Arugam Bay",
    category: "Adventure",
    image: "surfAerial",
    overview: "Cross the hills to a long right-hand break with space for lessons, lagoon walks and lazy afternoons.",
    highlights: ["Ella viewpoint", "Arugam Bay surf lesson", "Pottuvil lagoon"],
    route: ["ella", "arugam-bay", "udawalawe"],
    bestTime: "May to September",
    pace: "Active mornings with two long travel days",
    stays: "Hill lodge and a surf guesthouse",
    durationDays: 7,
    itinerary: days([
      ["Climb to Ella", "Leave after an early arrival or a night near the airport. Stop for lunch on the long drive."],
      ["Eastbound", "Walk to a viewpoint before descending to the coast."],
      ["First waves", "Meet an instructor to choose a break for your ability and conditions."],
      ["At your own pace", "Book another session or paddle on the lagoon with a guide."],
      ["Arugam Bay", "Keep a spare morning for the best conditions of your stay."],
      ["Udawalawe", "Drive towards the reservoir and stay near the park."],
      ["Departure", "Allow time for a safari only if your departure is late. Continue to the airport."]
    ])
  },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);
