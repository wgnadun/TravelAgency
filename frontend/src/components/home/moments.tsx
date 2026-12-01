import Image from "next/image";
import Link from "next/link";
import { Band, Heading } from "@/components/common/blocks";
import { getImage, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

const moments: { image: ImageKey; title: string; place: string; href: string; className?: string }[] = [
  { image: "perahera", title: "Esala Perahera", place: "Kandy · July or August", href: "/destinations/kandy", className: "sm:col-span-2 lg:row-span-2" },
  { image: "leopard", title: "Leopard country", place: "Yala National Park", href: "/destinations/yala", className: "lg:col-span-2" },
  { image: "elephantFamily", title: "Elephant families", place: "Minneriya", href: "/destinations/minneriya" },
  { image: "galleFort", title: "Fort streets", place: "Galle", href: "/destinations/galle" },
  { image: "stiltFishermen", title: "Southern sunsets", place: "South coast journey", href: "/packages/southern-coast-escape", className: "sm:col-span-2" },
  { image: "tusker", title: "Wild encounters", place: "Wildlife and safari", href: "/wildlife", className: "sm:col-span-2" },
];

export function Moments() {
  return (
    <Band>
      <Heading center title="Moments from the island" intro="Festivals, wildlife and coast: choose what draws you in." />
      <div className="moment-grid grid auto-rows-[230px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {moments.map((m) => (
          <Link key={m.image} href={m.href} className={cn("reveal group relative overflow-hidden rounded-2xl bg-brand-900", m.className)}>
            <Image
              src={getImage(m.image).src}
              alt={getImage(m.image).alt}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              style={{ objectPosition: getImage(m.image).position }}
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <h3 className="font-display text-2xl">{m.title}</h3>
              <p className="text-sm text-gold-300">{m.place}</p>
            </div>
          </Link>
        ))}
      </div>
    </Band>
  );
}
