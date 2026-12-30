import { Breadcrumb, ToursForPlace } from "@/components/common/journey-links";
import { pageMeta } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, Heading, primaryLink } from "@/components/common/blocks";
import { Related } from "@/components/common/related";
import { destinations, getDestination } from "@/data/destinations";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const destination = getDestination((await params).slug);
  return destination ? pageMeta("/destinations/" + destination.slug, destination.name, destination.description, destination.image) : {};
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const destination = getDestination((await params).slug);
  if (!destination) notFound();

  return (
    <>
      <PageHero eyebrow={destination.region} title={destination.name} intro={destination.tagline} image={destination.image} />
      <Band>
        <Breadcrumb section="Destinations" href="/destinations" title={destination.name} />
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Heading title={`About ${destination.name}`} />
            <p className="leading-relaxed text-stone-600">{destination.description}</p>
            <p className="mt-4 text-sm text-stone-700"><strong>Best time to visit:</strong> {destination.bestTime}</p>
            <p className="mt-1 text-sm text-stone-700"><strong>Suggested stay:</strong> {destination.stay}</p>
            <p className="mt-1 text-sm text-stone-700"><strong>Ideal for:</strong> {destination.idealFor.join(", ")}</p>
          </div>
          <aside className="space-y-5 rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <h2 className="font-display text-lg font-medium">Highlights</h2>
            <CheckList items={destination.highlights} />
            <Link href={`/contact?interest=${encodeURIComponent(destination.name)}#enquiry`} className={primaryLink}>Enquire now</Link>
          </aside>
        </div>
      </Band>
      <ToursForPlace slug={destination.slug} />
      <Related
        title="Other places to consider"
        items={[
          ...destinations.filter((d) => d.slug !== destination.slug && d.region === destination.region),
          ...destinations.filter((d) => d.region !== destination.region && d.image),
        ]
          .slice(0, 3)
          .map((d) => ({ href: `/destinations/${d.slug}`, title: d.name, eyebrow: d.region, description: d.tagline, image: d.image }))}
      />
    </>
  );
}
