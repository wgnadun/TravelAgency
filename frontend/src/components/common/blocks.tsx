import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export const primaryLink =
  "inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#993A24] via-[#AA4A30] to-[#BC593D] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:opacity-95";

export function Band({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("bg-white py-14 md:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Heading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">{title}</h2>
      {intro && <p className="mt-2 text-sm sm:text-base text-stone-600 leading-relaxed">{intro}</p>}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm text-stone-700">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CtaBand() {
  return (
    <section className="bg-[#FDF6F0] border-y border-[#F6E1D3] py-14 text-center">
      <Container>
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">Plan your Sri Lanka journey</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">
          Tell us how you like to travel and we will design an itinerary around you.
        </p>
        <Link href="/tailor-made" className={cn(primaryLink, "mt-6")}>
          Start planning
        </Link>
      </Container>
    </section>
  );
}
