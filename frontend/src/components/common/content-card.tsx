import Image from "next/image";
import Link from "next/link";
import { Mountain } from "lucide-react";
import { getImage, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

export interface CardData {
  title: string;
  eyebrow: string;
  description: string;
  image?: ImageKey;
  href: string;
  linkLabel?: string;
}

function CardMedia({ image, className }: { image?: ImageKey; className?: string }) {
  return (
    <div className={cn("card-media relative overflow-hidden rounded-xl bg-brand-100 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-brand-900/20", className)}>
      {image ? (
        <Image
          src={getImage(image).src}
          alt={getImage(image).alt}
          style={{ objectPosition: getImage(image).position }}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
      ) : (
        <Mountain aria-hidden className="absolute inset-0 m-auto h-10 w-10 stroke-1 text-brand-500/60" />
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
  layout = "grid",
}: CardData & { layout?: "grid" | "list" }) {
  const list = layout === "list";
  return (
    <Link href={href} className={cn("reveal group flex flex-col gap-4", list && "sm:flex-row sm:items-center sm:gap-6")}>
      <CardMedia image={image} className={cn("aspect-[4/3] w-full", list && "sm:w-64 sm:shrink-0")} />
      <div className="flex-1">
        <p className="text-xs text-stone-500">{eyebrow}</p>
        <h3 className="mt-1 font-display text-xl text-brand-950">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{description}</p>
        <span className="mt-3 inline-block text-sm font-semibold text-brand-700 underline-offset-4 group-hover:underline">
          {linkLabel} →
        </span>
      </div>
    </Link>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
