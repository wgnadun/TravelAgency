"use client";

import { ViewTransition } from "react";
import { usePathname } from "next/navigation";

/**
 * Cross-fades between routes. Keying on the path gives the old and new pages
 * separate snapshots, so the old one stays where the visitor left it instead of
 * sliding or stretching to the new page's position.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} default="none" enter="page-enter" exit="page-exit">
      <div>{children}</div>
    </ViewTransition>
  );
}
