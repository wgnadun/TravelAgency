import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, Heading } from "@/components/common/blocks";
import { Breadcrumb, QuoteLinks, ToursForPlace } from "@/components/common/journey-links";
import { PageHero } from "@/components/common/page-hero";
import { activities } from "@/data/experiences";
import { dayTours } from "@/data/day-tours";
import { pageMeta } from "@/lib/metadata";

export const generateStaticParams = () => activities.map(({ slug }) => ({ slug }));
const find = (slug: string) => activities.find((a) => a.slug === slug) ?? notFound();

export async function generateMetadata({ params }: PageProps<"/activities/[slug]">) {
  const activity = find((await params).slug);
  return pageMeta("/activities/" + activity.slug, activity.title, activity.description, activity.image);
}

export default async function Activity({ params }: PageProps<"/activities/[slug]">) {
  const a = find((await params).slug);
  const day = dayTours.find((d) => d.place === a.place);
  return <>
    <PageHero title={a.title} eyebrow={a.where} intro={a.description} image={a.image} />
    <Band>
      <Breadcrumb section="Activities" href="/activities" title={a.title} />
      <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <Heading title="Planning your experience" eyebrow={a.duration} intro={a.advice} />
          {day && <Link className="block font-semibold text-brand-700 underline" href={"/day-tours/" + day.slug}>Nearby day trip · {day.title}</Link>}
          {["spice-gardens","cinnamon","cooking"].includes(a.slug) && <Link className="mt-4 block font-semibold text-brand-700 underline" href="/spices">Meet the spices of Ceylon</Link>}
        </div>
        <aside className="space-y-4 rounded-2xl bg-sand p-6">
          <h2 className="font-display text-2xl">Add to my journey</h2>
          <p className="text-sm leading-relaxed">Tell us where you’ll be staying and when. We’ll check timings, local availability and costs for your party.</p>
          <QuoteLinks title={a.title} />
        </aside>
      </div>
    </Band>
    <ToursForPlace slug={a.place} />
  </>;
}
