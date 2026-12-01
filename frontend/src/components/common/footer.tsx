import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Compass, ShieldCheck, Mail, Phone, MapPin, Award } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      {/* Trust & Guarantee Strip */}
      <div className="border-b border-stone-800/80 bg-stone-900/60 py-6">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="h-6 w-6 text-amber-400 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-white">Government Certified</h4>
                <p className="text-xs text-stone-400">Registered with Sri Lanka Tourism Development Authority</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Award className="h-6 w-6 text-amber-400 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-white">Direct Island Destination Specialist</h4>
                <p className="text-xs text-stone-400">Zero middlemen, best rates & handcrafted private routes</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-6 w-6 text-amber-400 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-white">24/7 In-Country Support</h4>
                <p className="text-xs text-stone-400">Instant dedicated assistance throughout your stay</p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Footer Content */}
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand & About */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-900 text-amber-400">
                <Compass className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-stone-400">
              {siteConfig.description}
            </p>
            <p className="text-xs text-amber-400/90 font-medium">
              SLTDA License: {siteConfig.contact.sltdaLicense}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore Journeys
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/tours" className="transition-colors hover:text-white">
                  All Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="transition-colors hover:text-white">
                  Sri Lanka Destinations
                </Link>
              </li>
              <li>
                <Link href="/tailor-made" className="transition-colors hover:text-white">
                  Bespoke Private Itinerary
                </Link>
              </li>
              <li>
                <Link href="/wildlife" className="transition-colors hover:text-white">
                  Wildlife & Safari Expeditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About {siteConfig.name}
                </Link>
              </li>
              <li>
                <Link href="/why-us" className="transition-colors hover:text-white">
                  Why Travel With Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="transition-colors hover:text-white">
                  Guest Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact Island Concierge
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Island Concierge
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <span>
                  {siteConfig.contact.address.street}, {siteConfig.contact.address.city},{" "}
                  {siteConfig.contact.address.country}
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{siteConfig.contact.primaryPhone}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{siteConfig.contact.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between border-t border-stone-800 pt-8 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="mt-4 flex space-x-6 sm:mt-0">
            <Link href="/privacy" className="hover:text-stone-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-stone-300">
              Terms of Booking
            </Link>
            <Link href="/sitemap.xml" className="hover:text-stone-300">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
