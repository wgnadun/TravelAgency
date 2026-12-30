import { PageHero } from "@/components/common/page-hero";
import { Comparison } from "@/components/common/saved-tours";
import { Band } from "@/components/common/blocks";
import { getPackage } from "@/data/tours";

export const metadata = { title: "Saved journeys", robots: { index: false } };

export default async function Saved({ searchParams }: PageProps<"/saved">) {
  const { tours } = await searchParams;
  const shared = typeof tours === "string" ? [...new Set(tours.split(",").filter(s => getPackage(s)))].slice(0, 3) : [];
  return <>
    <PageHero title="Compare journeys" image="train" />
    <Band><Comparison shared={shared} /></Band>
  </>;
}
