import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

export const primaryLink =
  "shine inline-flex items-center justify-center rounded-full bg-brand-700 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-xl hover:bg-brand-500";

export const goldLink =
  "shine inline-flex items-center justify-center rounded-full bg-gold-400 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-brand-950 shadow-md transition-all hover:-translate-y-0.5 hover:shadow-xl hover:bg-gold-300";

export function Band({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("screen bg-white py-16 md:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Heading({
  title,
  intro,
  eyebrow,
  center,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("section-heading reveal mb-10 max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-2 text-sm text-brand-500">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-normal text-brand-950 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 leading-relaxed text-stone-600">{intro}</p>}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm text-stone-700">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50">
            <Check className="h-3 w-3 text-brand-700" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CtaBand() {
  return (
    <section className="screen relative overflow-hidden bg-brand-950 py-20 text-center text-white">
      <Image src={images.stiltFishermen.src} alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <Container className="reveal relative">
        <h2 className="font-display text-3xl sm:text-4xl">Plan your Sri Lanka journey</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/80">
          Tell us how you like to travel and we will design an itinerary around you.
        </p>
        <Link href="/tailor-made" className={cn(goldLink, "mt-7")}>Start planning</Link>
      </Container>
    </section>
  );
}
