import Link from "next/link";
import { PageHero } from "@/components/common/page-hero";
import { Band, Heading, primaryLink } from "@/components/common/blocks";
import { Faq } from "@/components/home/faq";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/travel-guide", "Sri Lanka Travel Guide", "Plan your arrival, choose a coast and prepare for temples, train journeys, spice gardens and safaris.", "train");

const essentials = [
  ["Entry and travel documents", "Check the rules for your passport and purpose of visit before you book and again before departure. Use the official immigration website for current visa and ETA information.", "Sri Lanka Immigration", "https://www.immigration.gov.lk/pages_e.php?id=14"],
  ["Choosing a coast", "Thinking of a winter beach break? Explore Galle and Mirissa from December to April. For May to September, look east to Trincomalee or Arugam Bay. Allow flexibility for changing weather.", "Explore by month", "/destinations#seasons"],
  ["Your first night", "If you arrive late at Bandaranaike International Airport, consider a night in Negombo before a long drive inland. Share your arrival time, flight and luggage needs with your driver.", "Plan an airport transfer", "/airport-transfers"],
  ["Money and connectivity", "Allow some Sri Lankan rupees for markets and small cafés. Confirm card acceptance with your accommodation. Compare local SIM and roaming options before travelling into the hills.", "Planning a budget", "/blogs/trip-costs"],
  ["Temples and festivals", "Pack a shoulder covering and clothes that cover your knees. Remove shoes where requested and ask before taking photographs. Check festival dates and Poya holiday opening hours for your route.", "Explore Kandy", "/destinations/kandy"],
  ["Trains and road trips", "A shorter train ride can leave more time for the tea country. Ask about reserved seats, luggage and a backup drive before settling on a travel day.", "Hill country rail guide", "/blogs/hill-country-train-guide"],
  ["Local food and markets", "Try string hoppers for breakfast, pick out the spices in a lunchtime curry and ask about seasonal fruit. Share dietary needs ahead of a cooking visit.", "Discover Ceylon spices", "/spices"],
  ["Packing for different landscapes", "Bring light layers, a rain shell and shoes with grip for the hills. Pack binoculars for wildlife, a refillable bottle and a small day bag for the train.", "Plan a safari", "/blogs/responsible-wildlife-safari"],
  ["Help during your trip", "Keep your accommodation, local contact and insurer’s assistance details available offline. Check the tourism authority’s current contact directory before setting off.", "Sri Lanka Tourism", "https://www.srilanka.travel/"],
];
export default function Guide() {
  return <>
    <PageHero eyebrow="Before you go" title="Your Sri Lanka travel guide" intro="From the first night near the airport to a last cup of tea in the hills." image="train" />
    <Band>
      <Heading title="Travel essentials" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {essentials.map(([title, text, label, href]) => <article className="reveal flex flex-col rounded-2xl border border-brand-100 p-6" key={title}>
          <h2 className="font-display text-xl text-brand-950">{title}</h2>
          <p className="mb-5 mt-3 flex-1 text-sm leading-relaxed text-stone-600">{text}</p>
          <Link href={href} className="text-sm font-semibold text-brand-700 underline">{label}</Link>
        </article>)}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Link className={primaryLink} href="/blogs">Read the travel journal</Link>
        <Link className="text-sm font-semibold text-brand-700 underline" href="/transport">Compare vehicles</Link>
      </div>
    </Band>
    <Faq />
  </>;
}
