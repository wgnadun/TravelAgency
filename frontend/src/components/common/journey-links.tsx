import Link from "next/link";
import { getDestination } from "@/data/destinations";
import { packages } from "@/data/tours";
import { Related } from "./related";
import { whatsappUrl } from "./social-icons";
import { primaryLink } from "./blocks";

export function QuoteLinks({ title }: { title: string }) {
  const href = "/contact?interest=" + encodeURIComponent(title) + "#enquiry";
  return <div className="space-y-4 print:hidden">
    <Link href={href} className={primaryLink}>Request a quote</Link>
    {whatsappUrl && <a className="block text-sm font-semibold text-brand-700 underline" href={whatsappUrl + "?text=" + encodeURIComponent("Hello Ceylon Asiri, could you help me plan " + title + "?")}>Ask on WhatsApp</a>}
    <Link href="/terms" className="block text-sm text-brand-700 underline">Booking and cancellation terms</Link>
  </div>;
}

export function ToursForPlace({ slug }: { slug: string }) {
  const matches = packages.filter((p) => p.route.includes(slug));
  if (!matches.length) return null;
  return <Related title={"Journeys through " + getDestination(slug)?.name} items={matches.slice(0, 3).map((p) => ({
    href: "/packages/" + p.slug, title: p.title, eyebrow: p.durationDays + " days · " + p.category,
    description: p.overview, image: p.image, linkLabel: "View itinerary",
  }))} />;
}

export function Breadcrumb({ section, href, title }: { section: string; href: string; title: string }) {
  return <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-2 text-sm text-brand-700 print:hidden">
    <Link className="underline" href="/">Home</Link> / <Link className="underline" href={href}>{section}</Link> /
    <span aria-current="page" className="text-stone-600">{title}</span>
  </nav>;
}
