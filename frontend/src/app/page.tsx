import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SocialFloatingBar } from "@/components/common/social-floating-bar";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band, CtaBand, Heading } from "@/components/common/blocks";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/tours";
import {
  MapPin,
  UserCheck,
  Coins,
  Footprints,
  Star,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  const strengths = [
    {
      title: "CUSTOMIZED HOLIDAY SOLUTIONS",
      icon: MapPin,
    },
    {
      title: "FRIENDLY TEAM OF EXPERT TRAVEL CONSULTANTS",
      icon: UserCheck,
    },
    {
      title: "COMPETITIVE PRICING",
      icon: Coins,
    },
    {
      title: "ACCESS TO UNIQUE EXPERIENCES",
      icon: Footprints,
    },
    {
      title: "PREMIUM SERVICE",
      icon: Star,
    },
  ];

  return (
    <div className="relative min-h-screen bg-white text-stone-900 selection:bg-amber-800 selection:text-white">
      {/* ========================================================= */}
      {/* 1. HERO SECTION (Sigiriya Panoramic Aerial Landscape) */}
      {/* ========================================================= */}
      <section className="relative w-full h-[480px] sm:h-[580px] md:h-[650px] lg:h-[720px] overflow-hidden bg-stone-900">
        {/* Full-width Hero Image */}
        <Image
          src="/images/sigiriya_hero.jpg"
          alt="Aerial panoramic view of Sigiriya Lion Rock Fortress, Sri Lanka"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="absolute inset-x-0 bottom-20 sm:bottom-28 z-10 px-6 text-center text-white">
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold drop-shadow-lg">Discover Sri Lanka your way</h1>
          <p className="mt-2 text-sm sm:text-base drop-shadow">Private, tailor-made journeys across the island</p>
        </div>

        {/* Floating Left Social Bar */}
        <SocialFloatingBar />

        {/* Bottom soft transition into page background */}
        <div className="absolute bottom-0 inset-x-0 h-16 sm:h-24 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
      </section>

      {/* ========================================================= */}
      {/* 2. ABOUT US & STRENGTHS SECTION */}
      {/* ========================================================= */}
      <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden bg-white">
        {/* Subtle background nature silhouettes on the sides */}
        <div className="absolute inset-y-0 left-0 w-48 opacity-[0.035] bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-emerald-900 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-64 opacity-[0.035] bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-amber-900 to-transparent pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* ----------------- LEFT COLUMN: IMAGE COLLAGE & STRENGTHS ----------------- */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              {/* Composite Collage Layout */}
              <div className="relative grid grid-cols-12 gap-3.5 sm:gap-4 items-start">
                
                {/* Top-Left Floating Sambar Deer Thumbnail */}
                <div className="col-span-4 sm:col-span-3">
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-md border-2 border-white hover:scale-102 transition-transform duration-300">
                    <Image
                      src="/images/sambar_deer.jpg"
                      alt="Wild Sambar Deer at Horton Plains"
                      fill
                      sizes="(max-width: 768px) 30vw, 15vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Main Center Wide Elephants Image */}
                <div className="col-span-8 sm:col-span-9">
                  <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white hover:scale-101 transition-transform duration-300">
                    <Image
                      src="/images/elephants.jpg"
                      alt="Herd of wild Asian elephants in Minneriya National Park, Sri Lanka"
                      fill
                      sizes="(max-width: 768px) 70vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Bottom Row: Beach and Ella Nine Arch Bridge */}
                <div className="col-span-7 sm:col-span-8">
                  {/* Space reserved for overlapping strengths card */}
                </div>

                <div className="col-span-5 sm:col-span-4 -mt-10 sm:-mt-16 flex flex-col space-y-3.5 z-20">
                  {/* Tropical Beach Card */}
                  <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-lg border-2 border-white hover:scale-102 transition-transform duration-300">
                    <Image
                      src="/images/beach.jpg"
                      alt="Southern Sri Lanka tropical beach with traditional fishing boats"
                      fill
                      sizes="(max-width: 768px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Ella Scenic Train Card */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-lg border-2 border-white hover:scale-102 transition-transform duration-300">
                    <Image
                      src="/images/ella_train.jpg"
                      alt="Nine Arch Bridge with blue train in Ella Sri Lanka"
                      fill
                      sizes="(max-width: 768px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Overlapping STRENGTHS Card */}
              <div className="w-full bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-stone-200/80 -mt-16 sm:-mt-20 lg:-mt-24 relative z-30">
                <div className="mb-5">
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#993A24]">
                    STRENGTHS
                  </span>
                  <h3 className="text-stone-800 text-sm sm:text-base font-semibold mt-1">
                    Your Gateway to the World, Your Guide to Sri Lanka.
                  </h3>
                </div>

                {/* 5 Strengths Icons Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
                  {strengths.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex flex-col items-center justify-between p-3 sm:p-3.5 rounded-xl bg-[#FDF6F0] border border-[#F6E1D3] hover:border-[#E8BCA0] hover:shadow-xs transition-all text-center min-h-[110px]"
                      >
                        <div className="w-9 h-9 rounded-lg bg-white shadow-2xs flex items-center justify-center text-[#B85D38] mb-2 shrink-0">
                          <Icon className="h-5 w-5 stroke-[1.75]" />
                        </div>
                        <span className="text-[10px] leading-tight font-bold text-[#8B3A22] uppercase tracking-tight">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ----------------- RIGHT COLUMN: ABOUT US COPY ----------------- */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6 lg:pl-4">
              
              <div className="space-y-3">
                <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#993A24]">
                  ABOUT US
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.15]">
                  More than Just a Destination, <br />
                  <span className="text-[#993A24]">A Journey with Purpose.</span>
                </h2>
              </div>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-normal">
                At Thaprobana Globe Tours, we believe travel is the greatest teacher. Based in Sri
                Lanka, we specialise in bridging the gap between standard tourism and meaningful
                immersion. Whether it&apos;s academic, social contribution, or adrenaline fueled
                discovery, we design every itinerary with a focus on quality and purpose.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:opacity-95 hover:shadow-lg active:scale-95 bg-gradient-to-r from-[#993A24] via-[#AA4A30] to-[#BC593D] group"
                >
                  About Our Story
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>

          </div>
        </Container>
      </section>

      <Band className="bg-stone-50">
        <Heading title="Featured packages" intro="Starting points we can shape around you." />
        <CardGrid>
          {packages.filter((p) => p.isFeatured).map((p) => (
            <ContentCard key={p.slug} href={`/packages/${p.slug}`} title={p.title} eyebrow={`${p.durationDays} days`} description={p.overview} image={p.image} linkLabel="View itinerary" />
          ))}
        </CardGrid>
      </Band>
      <Band>
        <Heading title="Popular destinations" />
        <CardGrid>
          {destinations.filter((d) => d.image).slice(0, 3).map((d) => (
            <ContentCard key={d.slug} href={`/destinations/${d.slug}`} title={d.name} eyebrow={d.region} description={d.tagline} image={d.image} />
          ))}
        </CardGrid>
      </Band>
      <CtaBand />
    </div>
  );
}
