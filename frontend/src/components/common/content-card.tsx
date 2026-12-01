import Image from "next/image";
import Link from "next/link";
import { Check, Mountain } from "lucide-react";
import { getImage, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

export interface CardData {
  title: string;
  eyebrow: string;
  description: string;
  image?: ImageKey;
  href: string;
  linkLabel?: string;
  /** Anchor used to scroll to this card. */
  anchor?: string;
  /** Extra information, shown as a fuller card. */
  details?: {
    tagline: string;
    facts: { label: string; value: string }[];
    highlights: string[];
    tags: string[];
  };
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
  anchor,
  details,
}: CardData & { layout?: "grid" | "list" }) {
  const list = layout === "list";
  return (
    <Link
      id={anchor}
      href={href}
      className={cn(
        "reveal group flex flex-col gap-4",
        details && "rounded-2xl bg-white p-3 shadow-sm transition-shadow hover:shadow-xl",
        list && "sm:flex-row sm:items-center sm:gap-6",
      )}
    >
      <CardMedia image={image} className={cn("aspect-[4/3] w-full", list && "sm:w-64 sm:shrink-0")} />
      <div className={cn("flex flex-1 flex-col", details && "px-2 pb-2")}>
        <p className="text-xs text-stone-500">{eyebrow}</p>
        <h3 className="mt-1 font-display text-xl text-brand-950">{title}</h3>
        {details && <p className="mt-0.5 text-sm italic text-brand-500">{details.tagline}</p>}
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{description}</p>
        {details && (
          <>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-stone-100 py-3">
              {details.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">{fact.label}</dt>
                  <dd className="text-sm font-medium text-brand-950">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-stone-400">Highlights</p>
            <ul className="mt-1.5 space-y-1">
              {details.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-sm text-stone-700">
                  <Check aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                  {highlight}
                </li>
              ))}
            </ul>
            <ul aria-label="Ideal for" className="mt-3 flex flex-wrap gap-1.5">
              {details.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">{tag}</li>
              ))}
            </ul>
          </>
        )}
        <span className="mt-auto self-start pt-4 text-sm font-semibold text-brand-700 underline-offset-4 group-hover:underline">
          {linkLabel} →
        </span>
      </div>
    </Link>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
