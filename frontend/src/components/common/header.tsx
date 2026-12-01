"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function Header() {
  const pathname = usePathname();
  const scrolled = React.useSyncExternalStore(subscribe, () => window.scrollY > 24, () => false);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 h-[76px] transition-all duration-500 has-[[aria-expanded=true]]:bg-brand-950",
        scrolled ? "bg-brand-950/95 shadow-lg backdrop-blur" : "bg-gradient-to-b from-black/60 to-transparent",
      )}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        <Link href="/" className="group flex shrink-0 items-center gap-3 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/60 text-gold-300 transition-transform group-hover:rotate-45">
            <Compass className="h-6 w-6 stroke-[1.5]" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-lg font-bold leading-tight tracking-[0.14em]">THAPROBANA</span>
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/70">Globe Tours</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
          {siteConfig.navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors hover:text-gold-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-gold-400 after:transition-transform hover:after:scale-x-100",
                  active ? "text-gold-300 after:scale-x-100" : "text-white after:scale-x-0",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/tailor-made"
          className="shine hidden shrink-0 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-950 transition-colors hover:bg-gold-300 xl:inline-flex"
        >
          Plan my trip
        </Link>

        <MobileNav />
      </Container>
    </header>
  );
}
