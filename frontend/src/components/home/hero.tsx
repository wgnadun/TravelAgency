import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { goldLink } from "@/components/common/blocks";
import { images } from "@/data/images";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-brand-950 text-center text-white">
      <Image src={images.sigiriya.src} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="settle object-cover" />
      <div className="absolute inset-0 bg-brand-950/45" />
      <Container className="rise relative py-28">
        <p className="font-script text-4xl text-gold-300 sm:text-5xl">Ayubowan</p>
        <h1 className="mx-auto mt-3 max-w-4xl text-balance font-display text-4xl font-light leading-tight sm:text-6xl">
          Sri Lanka, designed around you
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base text-white/90">
          Private, tailor-made journeys with a local team.
        </p>
        <div className="mt-9">
          <Link href="/tailor-made" className={goldLink}>Design my journey</Link>
        </div>
      </Container>
    </section>
  );
}
