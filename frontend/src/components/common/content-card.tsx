import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { images, type ImageKey } from "@/data/images";

function CardMedia({ image }: { image?: ImageKey }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-amber-800 via-amber-900 to-red-950">
      {image ? (
        <Image
          src={images[image].src}
          alt={images[image].alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <Compass aria-hidden className="absolute inset-0 m-auto h-12 w-12 text-amber-300/60" />
      )}
    </div>
  );
}

export function ContentCard({
  title,
  eyebrow,
  description,
  image,
  href,
  linkLabel = "View details",
}: {
  title: string;
  eyebrow: string;
  description: string;
  image?: ImageKey;
  href: string;
  linkLabel?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <CardMedia image={image} />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#993A24]">{eyebrow}</p>
        <h3 className="mt-1 font-serif text-xl font-bold text-stone-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{description}</p>
        <span className="mt-4 inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#993A24]">
          {linkLabel}
          <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
