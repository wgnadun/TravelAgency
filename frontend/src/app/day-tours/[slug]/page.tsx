import { notFound } from "next/navigation";
import { Band, Heading } from "@/components/common/blocks";
import { Breadcrumb, QuoteLinks, ToursForPlace } from "@/components/common/journey-links";
import { PageHero } from "@/components/common/page-hero";
import { dayTours } from "@/data/day-tours";
import { pageMeta } from "@/lib/metadata";

export const generateStaticParams = () => dayTours.map(({ slug }) => ({ slug }));
const find = (slug: string) => dayTours.find((t) => t.slug === slug) ?? notFound();

export async function generateMetadata({ params }: PageProps<"/day-tours/[slug]">) {
  const tour = find((await params).slug);
  return pageMeta("/day-tours/" + tour.slug, tour.title, tour.overview, tour.image);
}

export default async function DayTrip({ params }: PageProps<"/day-tours/[slug]">) {
  const tour = find((await params).slug);
  return <>
    <PageHero title={tour.title} eyebrow={tour.duration + " · From " + tour.from} image={tour.image} intro={tour.overview} />
    <Band>
      <Breadcrumb section="Day tours" href="/day-tours" title={tour.title} />
      <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <Heading title="Your day out" intro={"Suggested plan with pick-up and return in " + tour.from + "."} />
          <ol className="space-y-6 border-l-2 border-brand-100 pl-6">
            {tour.plan.map((step, i) => <li key={step}>
              <h3 className="mb-1 font-display text-xl text-brand-900">{["Setting out", "Along the way", "Before you return"][i]}</h3>
              <p className="leading-relaxed text-stone-600">{step}</p>
            </li>)}
          </ol>
        </div>
        <aside className="space-y-5 rounded-2xl bg-sand p-6">
          <h2 className="font-display text-2xl">Plan this day</h2>
          <p className="text-sm leading-relaxed">Tell us your hotel, preferred day and group size. Check your quotation for timings, transport, guide, meals and entry fees before booking.</p>
          <QuoteLinks title={tour.title + " from " + tour.from} />
        </aside>
      </div>
    </Band>
    <ToursForPlace slug={tour.place} />
  </>;
}
