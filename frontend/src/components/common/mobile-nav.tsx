"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail, Send } from "lucide-react";
import { SocialLinks } from "@/components/common/social-icons";
import { siteConfig } from "@/config/site";

export function MobileNav() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="p-2 text-white hover:text-gold-300"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="menu-panel absolute inset-x-0 top-full flex h-[calc(100dvh-76px)] flex-col justify-between overflow-y-auto bg-brand-950 p-6">
          <nav aria-label="Mobile" className="flex flex-col">
            {[
              ...siteConfig.navItems,
              { label: "Tailor-Made", href: "/tailor-made" },
              { label: "Our Transport", href: "/transport" },
              { label: "Saved tours", href: "/saved" },
              { label: "Travel journal", href: "/blogs" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="border-b border-white/10 py-3 font-display text-lg text-white hover:text-gold-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-4 pt-6 text-sm text-white/80">
            <SocialLinks />
            {siteConfig.contact.primaryPhone && <a href={`tel:${siteConfig.contact.primaryPhone.replace(/\s+/g, "")}`} className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold-300" />
              {siteConfig.contact.primaryPhone}
            </a>}
            {siteConfig.contact.email && <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold-300" />
              {siteConfig.contact.email}
            </a>}
            <Link
              href="/contact"
              onClick={close}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-4 py-3 text-xs font-bold uppercase tracking-wider text-brand-950"
            >
              <Send className="h-3.5 w-3.5" />
              Enquire now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
