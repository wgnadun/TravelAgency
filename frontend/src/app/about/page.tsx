import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/common/page-hero";
import { Band, CheckList, CtaBand, Heading, primaryLink } from "@/components/common/blocks";
import { siteConfig } from "@/config/site";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "About Us",
  description: `Meet ${siteConfig.name}, a Sri Lanka based travel company designing journeys with purpose.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="More than a destination, a journey with purpose." image="train" />
      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-stone-600">
            <Image
              src="/brand/logo-black.png"
              alt={`${siteConfig.name} logo`}
              width={900}
              height={236}
              className="h-auto w-full max-w-xs"
            />
            <Heading title="Who we are" />
            <p>
              At {siteConfig.name}, we believe travel is the greatest teacher. Based in Sri Lanka, we specialise in
              bridging the gap between standard tourism and meaningful immersion.
            </p>
            <p>
              Whether it is academic, social contribution or adrenaline-fuelled discovery, we design every itinerary
              with a focus on quality and purpose.
            </p>
            <Link href="/why-us" className={primaryLink}>Why travel with us</Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image src={images.elephants.src} alt={images.elephants.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </Band>
      <Band className="bg-stone-50">
        <Heading title="What we stand for" />
        <CheckList
          items={[
            "Customised holidays built around your interests and pace",
            "A friendly team of travel consultants who know the island",
            "Clear, competitive pricing",
            "Access to experiences beyond the usual route",
            "Respect for local communities, heritage and wildlife",
          ]}
        />
      </Band>
      <CtaBand />
    </>
  );
}
