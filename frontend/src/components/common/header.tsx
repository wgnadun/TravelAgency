import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { MobileNav } from "./mobile-nav";
import { Mail, Phone, Compass } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Top micro-bar */}
      <div className="border-b border-stone-200/70 bg-white py-1.5 text-xs text-stone-600 hidden md:block">
        <Container className="flex items-center justify-between">
          <div className="flex items-center space-x-3 text-[11px] text-stone-500">
            <span className="inline-flex items-center text-amber-700 font-medium">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-600" />
              SLTDA License: {siteConfig.contact.sltdaLicense}
            </span>
          </div>

          <div className="flex items-center space-x-5 text-[11px]">
            {/* Email link */}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center text-stone-700 hover:text-amber-800 transition-colors"
            >
              <Mail className="h-3.5 w-3.5 mr-1.5 text-amber-700 shrink-0" />
              <span>{siteConfig.contact.email}</span>
            </a>

            <span className="text-stone-300">|</span>

            {/* Phone numbers */}
            <div className="inline-flex items-center space-x-2 text-stone-700">
              <Phone className="h-3.5 w-3.5 mr-1 text-amber-700 shrink-0" />
              {siteConfig.contact.phones.map((phone, idx) => (
                <span key={phone} className="inline-flex items-center">
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-amber-800">
                    {phone}
                  </a>
                  {idx < siteConfig.contact.phones.length - 1 && (
                    <span className="mx-1.5 text-stone-300">|</span>
                  )}
                </span>
              ))}
            </div>

            <span className="text-stone-300">|</span>

            {/* Language dropdown preview */}
            <div className="inline-flex items-center space-x-1.5 border border-stone-200 rounded px-2 py-0.5 bg-stone-50">
              <span className="text-sm leading-none" role="img" aria-label="UK flag">
                🇬🇧
              </span>
              <span className="font-medium text-stone-700 text-[11px]">English</span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation Row */}
      <div className="py-3.5 border-b border-stone-100">
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-800 via-amber-900 to-red-950 text-amber-300 shadow-xs transition-transform group-hover:scale-105">
              <Compass className="h-7 w-7 stroke-[1.75]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1">
                <span className="font-serif text-xl font-extrabold tracking-tight text-amber-900">
                  THAPROBANA
                </span>
                <span className="text-amber-500 text-xs">✦</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-semibold">
                Globe Tours & Expeditions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-6 xl:space-x-7">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-semibold text-stone-800 hover:text-amber-800 transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden xl:flex items-center space-x-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:opacity-95 hover:shadow-md active:scale-95 bg-gradient-to-r from-[#993A24] via-[#AA4A30] to-[#BC593D]"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Navigation Drawer Toggle */}
          <MobileNav />
        </Container>
      </div>
    </header>
  );
}
