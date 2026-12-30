import { pageMeta } from "@/lib/metadata";
import { getDestination } from "@/data/destinations";
import { RouteMap } from "@/components/common/route-map";
import { TourTools } from "@/components/common/saved-tours";
import { Breadcrumb, QuoteLinks } from "@/components/common/journey-links";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, Heading, primaryLink } from "@/components/common/blocks";
import { Related } from "@/components/common/related";
import { getPackage, packages } from "@/data/tours";

export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const tour = getPackage((await params).slug);
  return tour ? pageMeta("/packages/" + tour.slug, tour.title, tour.overview, tour.image) : {};
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const tour = getPackage((await params).slug);
  if (!tour) notFound();
  const stops = tour.route.map(s => getDestination(s)!);

  return (
    <>
      <PageHero eyebrow={`${tour.durationDays} days / ${tour.durationDays - 1} nights`} title={tour.title} intro={tour.overview} image={tour.image} />
      <dl className="grid grid-cols-2 gap-px bg-stone-200 md:grid-cols-4">
        {[
          ["Duration", `${tour.durationDays} days`],
          ["Travel style", tour.category],
          ["Format", "Private journey"],
          ["Price", "On request"],
        ].map(([term, detail]) => (
          <div key={term} className="bg-sand px-4 py-6 text-center">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-500">{term}</dt>
            <dd className="mt-1 font-display text-xl text-brand-950">{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="sticky top-[76px] z-20 flex justify-center bg-white/95 p-2 shadow-sm lg:hidden print:hidden">
        <Link href={"/contact?interest=" + encodeURIComponent(tour.title) + "#enquiry"} className={primaryLink}>Request a quote</Link>
      </div>
      <Band>
        <Breadcrumb section="Packages" href="/packages" title={tour.title} />
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Heading title="Itinerary" intro={stops.map(d => d.name).join(" → ")} />
            <ol className="space-y-5 border-l-2 border-brand-100 pl-6">
              {tour.itinerary.map((day) => (
                <li key={day.label}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">{day.label}</p>
                  <h3 className="font-semibold text-stone-900">{day.title}</h3>
                  <p className="text-sm text-stone-600">{day.detail}</p>
                </li>
              ))}
            </ol>
            <RouteMap stops={stops} />
            <div className="mt-8 space-y-4 text-sm leading-relaxed text-stone-600">
              <h2 className="font-display text-2xl text-brand-950">Planning notes</h2>
              <p><strong>Best time</strong> · {tour.bestTime}</p>
              <p><strong>Pace</strong> · {tour.pace}</p>
              <p><strong>Suggested stays</strong> · {tour.stays}</p>
              <p><strong>Your quotation</strong> · Ask for a breakdown of private transport, accommodation, meals, guide services and entry tickets. Only items listed in your written quotation are included.</p>
              <p><strong>Allow separately</strong> · Flights, visa fees, travel insurance, tips and personal spending. Rail seats, wildlife outings and host visits depend on local availability.</p>
            </div>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-28 rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="font-display text-lg font-medium">Highlights</h2>
            <CheckList items={tour.highlights} />
            <QuoteLinks title={tour.title} />
            <TourTools slug={tour.slug} />
          </aside>
        </div>
      </Band>
      <div className="print:hidden">
        <Related
          title="You may also like"
          items={packages
            .filter((p) => p.slug !== tour.slug)
            .sort((a, b) => b.route.filter(s => tour.route.includes(s)).length - a.route.filter(s => tour.route.includes(s)).length)
            .slice(0, 3)
            .map((p) => ({ href: `/packages/${p.slug}`, title: p.title, eyebrow: `${p.durationDays} days`, description: p.overview, image: p.image, linkLabel: "View itinerary" }))}
        />
      </div>
    </>
  );
}
