import Image from "next/image";
import Link from "next/link";
import { Band, Heading } from "@/components/common/blocks";
import { getImage, type ImageKey } from "@/data/images";

const experiences: { image: ImageKey; title: string; text: string; href: string }[] = [
  { image: "frescoes", title: "Ancient art", text: "The painted maidens of Sigiriya", href: "/destinations/sigiriya" },
  { image: "riceAndCurry", title: "Island flavours", text: "Rice and curry in many forms", href: "/contact?interest=Cookery%20and%20village%20life" },
  { image: "divers", title: "Under the sea", text: "Diving and snorkelling", href: "/contact?interest=Diving%20and%20snorkelling" },
  { image: "surferSunset", title: "Ride the waves", text: "Surfing and sunsets", href: "/activities" },
];

export function Experiences() {
  return (
    <Band className="bg-brand-950 text-white">
      <div className="[&_h2]:text-white [&_p]:text-white/75">
        <Heading center title="Taste, dive and discover" intro="Experiences that turn a holiday into your story." />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map((item) => (
          <Link
            key={item.image}
            href={item.href}
            className="tall-tile reveal group relative h-80 overflow-hidden rounded-t-full rounded-b-2xl bg-brand-900"
          >
            <Image
              src={getImage(item.image).src}
              alt={getImage(item.image).alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              style={{ objectPosition: getImage(item.image).position }}
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-center">
              <h3 className="font-display text-2xl">{item.title}</h3>
              <p className="text-sm text-gold-300">{item.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </Band>
  );
}
