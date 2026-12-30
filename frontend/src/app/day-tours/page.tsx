import { PageHero } from "@/components/common/page-hero";
import { CtaBand } from "@/components/common/blocks";
import { Explorer } from "@/components/common/explorer";
import { dayTours } from "@/data/day-tours";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/day-tours", "Sri Lanka Day Tours", "Search private day trips by starting point, from Matale spice gardens to the coast of Galle.", "galleFort");

export default function DayToursPage() {
  const items = dayTours.map((t) => ({
    href: "/day-tours/" + t.slug, title: t.title, eyebrow: t.duration + " · from " + t.from,
    description: t.overview, image: t.image, linkLabel: "View day plan",
    tags: { from: t.from, duration: t.duration }, keywords: t.plan.join(" "),
  }));
  return (
    <>
      <PageHero title="Make a single day count" image="galleFort" intro="Choose your starting point for a garden walk, a safari or a morning on the coast." />
      <Explorer noun="day tours" items={items} filters={[
        { name: "from", label: "All starting points", options: [...new Set(dayTours.map(t => t.from))].sort() },
        { name: "duration", label: "Any length", options: ["Half day", "Full day"] },
      ]} />
      <CtaBand />
    </>
  );
}
