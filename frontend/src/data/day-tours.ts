import type { ImageKey } from "./images";

export interface DayTour {
  slug: string;
  title: string;
  from: string;
  duration: string;
  image: ImageKey;
  overview: string;
  plan: string[];
  place: string;
}

export const dayTours: DayTour[] = [
  {
    slug: "matale-spice-gardens",
    title: "Matale Spice Gardens & Kitchen",
    from: "Kandy",
    duration: "Full day",
    image: "spices",
    overview: "Follow the scent of cloves from a garden path to a Sri Lankan kitchen.",
    plan: ["Morning garden walk in Matale to spot pepper vines, nutmeg and clove trees.", "Compare whole and ground spices, then prepare a coconut curry with your host.", "Share the dishes at lunch and return to Kandy. Tell us about dietary needs when enquiring."],
    place: "matale"
  },
  {
    slug: "cinnamon-coast",
    title: "Cinnamon on the South Coast",
    from: "Galle",
    duration: "Half day",
    image: "quills",
    overview: "Meet the people behind a Ceylon cinnamon quill on a visit inland from Galle.",
    plan: ["Leave the fort for a small cinnamon holding by prior arrangement.", "See how a stem is prepared and thin strips are rolled when peelers are working.", "Taste a cinnamon infusion and return to Galle. We confirm the demonstration before booking."],
    place: "galle"
  },
  {
    slug: "sigiriya-dambulla",
    title: "Sigiriya & Dambulla",
    from: "Kandy",
    duration: "Full day",
    image: "sigiriya",
    overview: "Climb Lion Rock, then trace the painted ceilings of Dambulla’s caves.",
    plan: ["Start early for the gardens and steps at Sigiriya.", "Pause for a village lunch, then climb to the cave shrines.", "Return via Matale with an optional stop for spices. Bring socks for temple visits."],
    place: "sigiriya"
  },
  {
    slug: "galle-fort",
    title: "Galle Fort & South Coast",
    from: "Colombo",
    duration: "Full day",
    image: "galleFort",
    overview: "Walk the lanes of Galle and linger by the sea after lunch.",
    plan: ["Take the expressway south and meet a guide at the fort.", "Explore the lighthouse and ramparts, then choose a café for lunch.", "Stop at a nearby bay before the drive to Colombo."],
    place: "galle"
  },
  {
    slug: "kandy",
    title: "Kandy Heritage Day",
    from: "Colombo",
    duration: "Full day",
    image: "perahera",
    overview: "Combine Peradeniya’s gardens with a lakeside walk and the Temple of the Tooth.",
    plan: ["Leave Colombo early and follow the road up to Peradeniya.", "Walk among the palms before continuing to the lakeside temple.", "Stop by the market before returning. The Perahera procession pictured is seasonal."],
    place: "kandy"
  },
  {
    slug: "colombo-city",
    title: "Colombo City Tour",
    from: "Colombo",
    duration: "Half day",
    image: "colombo",
    overview: "Meet Colombo through its spice stalls, historic streets and ocean promenade.",
    plan: ["Walk past the old commercial buildings of Fort.", "Follow the lanes of Pettah for tea, spices and short eats.", "Take a sea breeze break on Galle Face Green before returning."],
    place: "colombo"
  },
  {
    slug: "minneriya-safari",
    title: "Minneriya Elephant Safari",
    from: "Sigiriya",
    duration: "Half day",
    image: "elephantFamily",
    overview: "Spend an afternoon beside the reservoir looking for herds and wading birds.",
    plan: ["Meet your jeep guide for an afternoon drive.", "Follow the park tracks and give animals room to move.", "Leave before gate closing and return to your hotel. Sightings vary."],
    place: "minneriya"
  },
  {
    slug: "ella-highlights",
    title: "Ella Highlights",
    from: "Ella",
    duration: "Full day",
    image: "train",
    overview: "Look down over the hills, walk to Nine Arch Bridge and taste estate tea.",
    plan: ["Walk up Little Adam’s Peak in the cool morning air.", "Continue to a viewpoint near Nine Arch Bridge and stop for lunch.", "Request a tea tasting before returning to town."],
    place: "ella"
  },
  {
    slug: "negombo-lagoon",
    title: "Negombo Lagoon",
    from: "Negombo",
    duration: "Half day",
    image: "negombo",
    overview: "A quiet start among boats, canals and lagoon birds.",
    plan: ["Meet a local boat operator beside the lagoon.", "Explore the mangrove edges if the weather allows.", "Walk by the canal and stop for tea before returning."],
    place: "negombo"
  },
  {
    slug: "anuradhapura",
    title: "Sacred Anuradhapura",
    from: "Anuradhapura",
    duration: "Full day",
    image: "anuradhapura",
    overview: "Explore a living pilgrimage city with time for quiet stops in the shade.",
    plan: ["Start around the sacred bodhi tree.", "Walk to Ruwanwelisaya and break for lunch.", "Visit the monastic ruins before returning to town. Bring clothing that covers knees and shoulders."],
    place: "anuradhapura"
  },
  {
    slug: "mirissa-whale-watching",
    title: "Whale Watching off Mirissa",
    from: "Mirissa",
    duration: "Half day",
    image: "beach",
    overview: "An early start on the water with time to look for whales and dolphins in season.",
    plan: [
      "Meet at the harbour for a briefing with the boat crew. Departures depend on the sea.",
      "Look for blows on the horizon. Ask for an operator that keeps a respectful distance from marine life.",
      "Return to the harbour and keep lunch plans flexible. Check cancellation arrangements before booking."
    ],
    place: "mirissa"
  },
  {
    slug: "tea-country",
    title: "Tea & Gardens of Nuwara Eliya",
    from: "Nuwara Eliya",
    duration: "Full day",
    image: "train",
    overview: "Spend a day among tea estates and gardens in the cool highlands.",
    plan: [
      "Head into the hills for a hosted walk among the tea bushes.",
      "Trace a tea leaf from plucking to the tasting cup. Factory access varies with production.",
      "Take a stroll beside Gregory Lake and return to your hotel in town."
    ],
    place: "nuwara-eliya"
  },
  {
    slug: "yala-jeep-safari",
    title: "Yala Jeep Safari",
    from: "Tissamaharama",
    duration: "Half day",
    image: "leopard",
    overview: "Follow a local guide from scrub forest to the lagoons of Yala National Park.",
    plan: [
      "Choose an early or late drive and confirm the open park entrance with your guide.",
      "Look for tracks, waterbirds and elephants. Stay patient around wildlife and leave space for animals to move.",
      "Return to your starting point. Ask about park entry, jeep hire and any seasonal closures before booking."
    ],
    place: "yala"
  },
];
