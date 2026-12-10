export const siteConfig = {
  name: "Ceylon Asiri",
  tagline: "Authentic Island Journeys",
  slogan: "Experience the Wonders of Ceylon",
  description:
    "Bespoke private tours, wildlife safaris, cultural journeys, and luxury wellness retreats in Sri Lanka. Tailor-made itineraries with private chauffeur guides and 24/7 concierge.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://serendibescapes.com",
  ogImage: "/images/sigiriya_hero.jpg",
  contact: {
    phones: ["+94 77 000 0001", "+94 76 000 0002", "+94 41 000 0003"],
    primaryPhone: "+94 77 000 0001",
    whatsapp: "+94 77 000 0000001",
    email: "concierge@serendibescapes.com",
    address: {
      street: "74 Galle Face Terrace",
      city: "Colombo 03",
      country: "Sri Lanka",
    },
    sltdaLicense: "SLTDA/SQA/PRO/00482",
    operatingHours: "24/7 Dedicated Concierge Service",
  },
  navItems: [
    { label: "Destinations", href: "/destinations" },
    { label: "Packages", href: "/packages" },
    { label: "Day Tours", href: "/day-tours" },
    { label: "Activities", href: "/activities" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  // Replace with your own profile URLs. An empty string hides that icon.
  socials: {
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "",
    tiktok: "",
  },
};

export type SiteConfig = typeof siteConfig;
