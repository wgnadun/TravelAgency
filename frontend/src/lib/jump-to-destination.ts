export const JUMP_EVENT = "destination:jump";

/** Asks the destination list to bring a card into view. */
export function jumpToDestination(slug: string) {
  window.dispatchEvent(new CustomEvent<string>(JUMP_EVENT, { detail: slug }));
}

/** Smoothly scrolls to a destination card and highlights it. */
export function scrollToCard(slug: string) {
  const card = document.getElementById(`destination-${slug}`);
  if (!card) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: still ? "auto" : "smooth", block: card.offsetHeight > window.innerHeight - 110 ? "start" : "center" });
  card.focus({ preventScroll: true });
  card.removeAttribute("data-highlight");
  // Restart the highlight if the same card is chosen twice.
  void card.offsetWidth;
  card.setAttribute("data-highlight", "");
  window.setTimeout(() => card.removeAttribute("data-highlight"), 2600);
}
