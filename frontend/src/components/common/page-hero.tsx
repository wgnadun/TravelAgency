import Image from "next/image";
import { Container } from "@/components/ui/container";
import { images, type ImageKey } from "@/data/images";

export function PageHero({
  eyebrow,
  title,
  intro,
  image = "sigiriya",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: ImageKey;
}) {
  return (
    <section className="relative overflow-hidden bg-stone-900">
      <Image src={images[image].src} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-stone-950/60" />
      <Container className="relative py-16 md:py-24 text-white">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-amber-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl sm:text-5xl font-extrabold leading-tight">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-sm sm:text-base text-stone-200 leading-relaxed">{intro}</p>}
      </Container>
    </section>
  );
}
