import Image from "next/image";
import { Container } from "@/components/ui/container";
import { getImage, type ImageKey } from "@/data/images";

export function PageHero({
  eyebrow,
  title,
  intro,
  image = "sigiriya",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: ImageKey;
}) {
  return (
    <section className="relative flex min-h-[42svh] md:min-h-[100svh] items-center overflow-hidden bg-brand-950 text-center">
      <Image src={getImage(image).src} style={{ objectPosition: getImage(image).position }} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-brand-950/55" />
      <Container className="relative pb-20 pt-28 md:pb-16 text-white">
        {eyebrow && <p className="mb-3 text-sm text-gold-300">{eyebrow}</p>}
        <h1 className="mx-auto max-w-3xl font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">{intro}</p>}
      </Container>
    </section>
  );
}
