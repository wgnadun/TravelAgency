const phones = (process.env.NEXT_PUBLIC_PHONES || "").split(",").map((p) => p.trim()).filter(Boolean);
const socials = {
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN || "",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE || "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK || "",
};

export const siteConfig = {
  name: "Ceylon Asiri",
  tagline: "Authentic Island Journeys",
  slogan: "Experience the Wonders of Ceylon",
  description: "Private Sri Lanka tours shaped around your dates, from the spice gardens of Matale to the tea hills, ancient cities and beaches of the Indian Ocean.",
  url: (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, ""),
  ogImage: "/images/sigiriya_hero.jpg",
  contact: {
    phones,
    primaryPhone: phones[0],
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Sri Lanka",
    sltdaLicense: process.env.NEXT_PUBLIC_SLTDA_LICENSE || "",
    operatingHours: process.env.NEXT_PUBLIC_OFFICE_HOURS || "",
  },
  navItems: [
    { label: "Destinations", href: "/destinations" },
    { label: "Packages", href: "/packages" },
    { label: "Day Tours", href: "/day-tours" },
    { label: "Activities", href: "/activities" },
    { label: "Ceylon Spices", href: "/spices" },
    { label: "Travel Guide", href: "/travel-guide" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socials,
  hasSocials: !!process.env.NEXT_PUBLIC_WHATSAPP || Object.values(socials).some(Boolean),
};

export type SiteConfig = typeof siteConfig;
