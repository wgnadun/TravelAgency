import Link from "next/link";
import { Compass, Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/common/social-icons";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Explore",
    links: [
      ["Tour packages", "/packages"],
      ["Destinations", "/destinations"],
      ["Day tours", "/day-tours"],
      ["Activities", "/activities"],
      ["Wildlife & safari", "/wildlife"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Why travel with us", "/why-us"],
      ["Our transport", "/transport"],
      ["Guest testimonials", "/reviews"],
      ["Travel journal", "/blogs"],
    ],
  },
];

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-brand-950 text-white/70">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/60 text-gold-300">
              <Compass className="h-6 w-6 stroke-[1.5]" />
            </span>
            <span className="font-display text-lg font-medium tracking-wide">{siteConfig.name}</span>
          </div>
          <p className="text-sm leading-relaxed">{siteConfig.description}</p>
          <p className="text-xs text-gold-300">SLTDA License: {contact.sltdaLicense}</p>
          <div className="pt-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white">Follow us</p>
            <SocialLinks />
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.25em] text-white">{column.title}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-gold-300">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.25em] text-white">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              {contact.address.street}, {contact.address.city}, {contact.address.country}
            </li>
            {contact.phones.map((phone) => (
              <li key={phone} className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-gold-300">{phone}</a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-300">{contact.email}</a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row sm:pr-24 lg:pr-24">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Booking</Link>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
