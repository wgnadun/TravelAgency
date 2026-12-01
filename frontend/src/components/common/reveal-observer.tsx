"use client";

import * as React from "react";

/**
 * Fades `.reveal` elements in as they scroll into view. Only elements that start
 * below the screen are hidden, so content is never invisible without JavaScript.
 */
export function RevealObserver() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.removeAttribute("data-reveal");
          target.animate(
            [
              { opacity: 0, transform: "translateY(36px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 900, delay: order++ * 90, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
          );
        }
      },
      // The large top margin also reveals anything the visitor has jumped past.
      { rootMargin: "100000px 0px -8% 0px" },
    );

    const register = () => {
      document.querySelectorAll(".reveal").forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.setAttribute("data-reveal", "pending");
        observer.observe(element);
      });
    };

    register();
    // Pick up content added by navigation, search and filters.
    const mutations = new MutationObserver(register);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.querySelectorAll("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal"));
    };
  }, []);

  return null;
}
