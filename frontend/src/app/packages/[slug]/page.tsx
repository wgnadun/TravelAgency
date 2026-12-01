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
  return { title: tour?.title, description: tour?.overview };
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const tour = getPackage((await params).slug);
  if (!tour) notFound();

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
      <Band>
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Heading title="Itinerary" />
            <ol className="space-y-5 border-l-2 border-brand-100 pl-6">
              {tour.itinerary.map((day) => (
                <li key={day.label}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">{day.label}</p>
                  <h3 className="font-semibold text-stone-900">{day.title}</h3>
                  <p className="text-sm text-stone-600">{day.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-28 rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="font-display text-lg font-medium">Highlights</h2>
            <CheckList items={tour.highlights} />
            <Link href={`/contact?interest=${encodeURIComponent(tour.title)}`} className={primaryLink}>Request a quote</Link>
          </aside>
        </div>
      </Band>
      <Related
        title="You may also like"
        items={packages
          .filter((p) => p.slug !== tour.slug)
          .sort((a, b) => Number(!!b.image) - Number(!!a.image))
          .slice(0, 3)
          .map((p) => ({ href: `/packages/${p.slug}`, title: p.title, eyebrow: `${p.durationDays} days`, description: p.overview, image: p.image, linkLabel: "View itinerary" }))}
      />
    </>
  );
}
