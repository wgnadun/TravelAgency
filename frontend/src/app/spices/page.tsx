import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/common/page-hero";
import { Band, Heading, primaryLink } from "@/components/common/blocks";
import { Related } from "@/components/common/related";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/spices", "Ceylon Spices & Culinary Tours", "Explore Sri Lanka through Ceylon cinnamon, pepper and cardamom, with garden walks, hands-on cookery and a five-day spice trail.", "spices");

const spices = [
  ["quills", "Ceylon cinnamon", "Unroll a quill to see the thin layers of inner bark tucked together by hand. Look for a small piece simmering in a pot of coconut milk and dhal."],
  ["pepper", "Black pepper", "Look up a supporting tree for the hanging strings of green berries. Crush a dried peppercorn and taste the warmth it brings to a sour fish curry."],
  ["cardamom", "Cardamom", "Split a green pod to release the dark seeds. Their floral scent carries through a cup of milk tea or a spoonful of jaggery custard."],
  ["cloves", "Cloves", "The tiny nail-shaped spice is a dried flower bud. Pick one out of a plate of fragrant yellow rice and notice how much aroma it holds."],
  ["nutmeg", "Nutmeg", "Inside a ripe fruit sits a single seed. A little grated nutmeg rounds out the sweetness of watalappan, a coconut and jaggery pudding."],
  ["mace", "Mace", "See the red lace wrapped around the nutmeg seed. It dries into delicate blades that cooks can grind into fragrant spice blends."],
];

export default function Spices() {
  return <>
    <PageHero eyebrow="Sri Lanka · Food & culture" title="The spices of Ceylon" intro="Walk among pepper vines in Matale, watch a cinnamon quill take shape near Galle and bring the flavours together over lunch." image="spices" />
    <Band>
      <Heading center eyebrow="A field guide" title="Six spices to look for" intro="Start with what you can see on the plant, then find it again on your plate." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {spices.map(([photo, name, text]) => <article key={name} className="reveal overflow-hidden rounded-2xl border border-brand-100">
          <div className="relative aspect-[2/1] bg-sand">
            <Image fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" src={"/images/" + photo + ".jpg"} alt={name} />
          </div>
          <div className="p-6">
            <h2 className="mb-3 font-display text-2xl text-brand-950">{name}</h2>
            <p className="text-sm leading-relaxed text-stone-600">{text}</p>
          </div>
        </article>)}
      </div>
    </Band>
    <Band className="bg-sand">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={images.riceSpread.src} alt={images.riceSpread.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/>
        </div>
        <div>
          <Heading eyebrow="5 days · 4 nights" title="Follow the Ceylon Spice Trail" intro="Start at a spice stall in Colombo. Head into the hills for a garden walk and a cooking lesson, then travel south to cinnamon country. We check host availability and harvest timing for your dates."/>
          <Link href="/packages/ceylon-spice-trail" className={primaryLink}>View itinerary</Link>
          <p className="mt-6 text-sm leading-relaxed">Taking spices home? Ask about the grower, harvest and packing date. Choose labelled packs and check the import rules at your destination.</p>
          <Link className="mt-4 block text-sm font-semibold text-brand-700 underline" href="/blogs/spice-markets">A cook’s walk through the spice markets</Link>
          <a className="mt-4 inline-block text-sm font-semibold text-brand-700 underline" href="https://www.srilankabusiness.com/spices/about/">Ceylon spices at the Sri Lanka Export Development Board</a>
        </div>
      </div>
    </Band>
    <Related title="Taste the island in a day" items={[
      { href: "/day-tours/matale-spice-gardens", title: "Matale garden walk", eyebrow: "From Kandy", description: "Trace a pepper vine and make lunch with a local host.", image: "spices" },
      { href: "/activities/cooking", title: "In a Sri Lankan kitchen", eyebrow: "Hands-on cookery", description: "Shop for produce, grate a coconut and toast a curry blend.", image: "riceAndCurry" },
      { href: "/day-tours/cinnamon-coast", title: "Cinnamon country", eyebrow: "From Galle", description: "Leave the fort for a morning with a cinnamon grower.", image: "quills" },
    ]} />
  </>;
}
