export const siteConfig = {
  name: "Thaprobana Globe Tours",
  tagline: "Curated Journeys Across Sri Lanka",
  description:
    "Bespoke private tours, wildlife safaris, cultural journeys, and luxury wellness retreats in Sri Lanka. Tailor-made itineraries with private chauffeur guides and 24/7 concierge.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://serendibescapes.com",
  ogImage: "/images/sigiriya_hero.jpg",
  contact: {
    phones: ["+94 77 150 2181", "+94 76 789 3509", "+94 41 226 6095"],
    primaryPhone: "+94 77 150 2181",
    whatsapp: "+94 77 150 2181",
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
    { label: "About Us", href: "/about" },
    { label: "Destinations", href: "/destinations" },
    { label: "Activities", href: "/activities" },
    { label: "Packages", href: "/packages" },
    { label: "Day Tours", href: "/day-tours" },
    { label: "Tailor-Made", href: "/tailor-made" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Our Transport", href: "/transport" },
  ],
  socials: {
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export type SiteConfig = typeof siteConfig;
