import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, Heading, primaryLink } from "@/components/common/blocks";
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
      <Band>
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Heading title="Itinerary" />
            <ol className="space-y-5 border-l-2 border-[#F6E1D3] pl-6">
              {tour.itinerary.map((day) => (
                <li key={day.label}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#993A24]">{day.label}</p>
                  <h3 className="font-semibold text-stone-900">{day.title}</h3>
                  <p className="text-sm text-stone-600">{day.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-5 rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="font-serif text-lg font-bold">Highlights</h2>
            <CheckList items={tour.highlights} />
            <p className="text-sm font-semibold text-stone-800">Price on request</p>
            <Link href={`/contact?interest=${encodeURIComponent(tour.title)}`} className={primaryLink}>Request a quote</Link>
          </aside>
        </div>
      </Band>
    </>
  );
}
