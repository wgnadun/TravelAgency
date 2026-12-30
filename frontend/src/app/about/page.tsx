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
      <PageHero title="Sri Lanka at your own pace" image="train" />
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
              At {siteConfig.name}, we plan private journeys across Sri Lanka. We start with the moments you want to make time for, whether that’s learning to temper dhal in Kandy or watching elephants at dusk in Minneriya.
            </p>
            <p>
              Your travel consultant pieces together the route, places to stay and time on the road. Before you decide, you can ask for fewer hotel changes, a slower morning or another day on the coast.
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
            "Written quotations with inclusions and optional costs",
            "Access to experiences beyond the usual route",
            "Respect for local communities, heritage and wildlife",
          ]}
        />
      </Band>
      <CtaBand />
    </>
  );
}
