"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileNav() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="p-2 text-stone-800 hover:text-amber-800 focus:outline-none"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-x-0 top-[73px] md:top-[103px] h-[calc(100dvh-73px)] md:h-[calc(100dvh-103px)] z-50 bg-stone-900/50 backdrop-blur-xs">
          <div className="absolute inset-y-0 right-0 w-full max-w-xs bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <nav className="flex flex-col space-y-3">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-semibold text-stone-800 hover:text-amber-800 py-1.5 border-b border-stone-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-stone-200 space-y-4">
              <a
                href={`tel:${siteConfig.contact.primaryPhone.replace(/\s+/g, "")}`}
                className="flex items-center text-xs font-semibold text-stone-700 hover:text-amber-800"
              >
                <Phone className="h-4 w-4 mr-2 text-amber-700" />
                {siteConfig.contact.primaryPhone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center text-xs font-medium text-stone-600 hover:text-amber-800"
              >
                <Mail className="h-4 w-4 mr-2 text-amber-700" />
                {siteConfig.contact.email}
              </a>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-sm bg-gradient-to-r from-[#993A24] via-[#AA4A30] to-[#BC593D]"
              >
                <Send className="h-3.5 w-3.5 mr-2" />
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
