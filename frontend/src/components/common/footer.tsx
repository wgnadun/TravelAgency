import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/common/social-icons";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Explore",
    links: [
      ["Tour packages", "/packages"],
      ["Saved tours", "/saved"],
      ["Destinations", "/destinations"],
      ["Day tours", "/day-tours"],
      ["Ceylon spices", "/spices"],
      ["Travel guide", "/travel-guide"],
      ["Activities", "/activities"],
      ["Wildlife & safari", "/wildlife"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Why travel with us", "/why-us"],
      ["Airport transfers", "/airport-transfers"],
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
          <Image
            src="/brand/logo-white.png"
            alt={`${siteConfig.name}: ${siteConfig.tagline}. ${siteConfig.slogan}`}
            width={900}
            height={216}
            className="h-auto w-full max-w-72"
          />
          <p className="text-sm leading-relaxed">{siteConfig.description}</p>
          {contact.sltdaLicense && <a className="text-xs text-gold-300 underline" href="https://www.srilanka.travel/travel-agents">SLTDA licence {contact.sltdaLicense}</a>}
          {siteConfig.hasSocials && <div className="pt-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white">Follow us</p>
            <SocialLinks />
          </div>}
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
              {contact.address}
            </li>
            {contact.phones.map((phone) => (
              <li key={phone} className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-gold-300">{phone}</a>
              </li>
            ))}
            {contact.email && <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-300">{contact.email}</a>
            </li>}
            <li><Link className="text-gold-300 underline" href="/contact#enquiry">Send a trip enquiry</Link></li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row sm:pr-24 lg:pr-24">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/credits" className="hover:text-white">Photo credits</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Booking</Link>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
