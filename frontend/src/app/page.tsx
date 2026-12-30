import { Faq } from "@/components/home/faq";
import { posts } from "@/data/posts";
import { Related } from "@/components/common/related";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { IslandMap } from "@/components/common/island-map";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand, Heading, primaryLink } from "@/components/common/blocks";
import { Experiences } from "@/components/home/experiences";
import { Hero } from "@/components/home/hero";
import { Moments } from "@/components/home/moments";
import { Testimonials } from "@/components/home/testimonials";
import { getReviews } from "@/data/reviews";
import { destinations } from "@/data/destinations";
import { durations, travelStyles } from "@/data/filters";
import { images } from "@/data/images";
import { packages } from "@/data/tours";

const featuredPlaces = ["sigiriya", "ella", "mirissa"].map((slug) => destinations.find((d) => d.slug === slug)!);

const field = "mt-1 w-full bg-transparent text-sm text-stone-800 focus:outline-none";
const fieldBox = "block px-4 py-2 md:border-r md:border-stone-200";
const fieldLabel = "block text-xs font-semibold text-brand-900";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Container className="relative z-10 -mt-12 md:-mt-28 md:mb-8">
        <form action="/packages" className="grid gap-2 rounded-2xl bg-white p-3 shadow-xl md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-center">
          <label className={fieldBox}>
            <span className={fieldLabel}>Search</span>
            <input name="q" placeholder="Place or activity" className={field} />
          </label>
          <label className={fieldBox}>
            <span className={fieldLabel}>Travel style</span>
            <select name="style" className={field}>
              <option value="">Any style</option>
              {travelStyles.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="block px-4 py-2">
            <span className={fieldLabel}>Duration</span>
            <select name="duration" className={field}>
              <option value="">Any length</option>
              {durations.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <button className={`${primaryLink} gap-2`}>
            <Search className="h-4 w-4" /> Find tours
          </button>
        </form>
      </Container>

      <Band className="bg-sand">
        <Heading center title="Featured journeys" intro="Starting points we can shape around you." />
        <CardGrid>
          {packages.filter((p) => p.isFeatured).map((p) => (
            <ContentCard key={p.slug} href={`/packages/${p.slug}`} title={p.title} eyebrow={`${p.durationDays} days · ${p.category}`} description={p.overview} image={p.image} linkLabel="View itinerary" />
          ))}
        </CardGrid>
        <p className="mt-10 text-center">
          <Link href="/packages" className="text-sm font-semibold text-brand-700 underline underline-offset-4">View all packages</Link>
        </p>
      </Band>

      <section className="py-16 md:py-24">
        <Container className="reveal grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={images.spices.src} alt={images.spices.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <Heading eyebrow="From garden to kitchen" title="The spices of Ceylon" intro="Break open a cardamom pod. Rub a clove leaf between your fingers. In Matale’s gardens and the cinnamon groves near Galle, the aromas of a Sri Lankan kitchen start to make sense." />
            <div className="flex flex-wrap items-center gap-6">
              <Link className={primaryLink} href="/spices">Explore Ceylon spices</Link>
              <Link className="text-sm font-semibold text-brand-700 underline" href="/packages/ceylon-spice-trail">Five-day spice trail</Link>
            </div>
          </div>
        </Container>
      </section>

      <Band>
        <Heading center title="Where to go" intro="From a fortress above the forest to quiet southern bays." />
        <CardGrid>
          {featuredPlaces.map((d) => (
            <ContentCard key={d.slug} href={`/destinations/${d.slug}`} title={d.name} eyebrow={d.region} description={d.tagline} image={d.image} />
          ))}
        </CardGrid>
        <p className="mt-10 text-center">
          <Link href="/destinations" className="text-sm font-semibold text-brand-700 underline underline-offset-4">View all destinations</Link>
        </p>
      </Band>

      <IslandMap />
      <p className="pb-12 text-center"><Link className="text-sm font-semibold text-brand-700 underline" href="/destinations#seasons">Choose where to go by month</Link></p>

      <Experiences />

      <Moments />

      <Testimonials reviews={getReviews()} />

      <Band className="bg-sand">
        <div className="reveal grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={images.elephants.src} alt={images.elephants.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl text-brand-950 sm:text-4xl">Get to know Ceylon Asiri</h2>
            <p className="mt-5 leading-relaxed text-stone-600">
              Our Sri Lankan team designs private journeys around the way you travel. Some mornings start before dawn in a safari jeep. Others start with a pot of tea and no plans until lunch. Tell us which sounds like you.
            </p>
            <Link href="/about" className={`${primaryLink} mt-8`}>About our story</Link>
          </div>
        </div>
      </Band>

      <Related title="Notes from the island" items={posts.slice(0, 3).map((p) => ({ href: "/blogs/" + p.slug, title: p.title, eyebrow: p.category, description: p.excerpt, image: p.image, linkLabel: "Read article" }))} />
      <Faq />
      <CtaBand />
    </>
  );
}
