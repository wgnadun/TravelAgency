import { Band, Heading } from "@/components/common/blocks";
import { EnquiryForm } from "@/components/common/enquiry-form";
import { PageHero } from "@/components/common/page-hero";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";

export const metadata = pageMeta("/airport-transfers", "Sri Lanka Airport Transfers", "Request a private pick-up or drop-off at Bandaranaike International Airport.", "negombo");

export default function Transfers() {
  return <>
    <PageHero title="Airport transfers" eyebrow="Bandaranaike International Airport · CMB" image="negombo" />
    <Band>
      <div className="grid items-start gap-10 lg:grid-cols-3">
        <div>
          <Heading title="Meet your driver" intro="Request a transfer to or from your accommodation. Enter the local date and time in Sri Lanka and tell us about child seats or oversized bags." />
          <Link className="font-semibold text-brand-700 underline" href="/transport">Compare vehicles</Link>
          <p className="mt-4 text-sm leading-relaxed text-stone-600">We’ll check the vehicle, fare and meeting point with you before confirming.</p>
        </div>
        <div className="lg:col-span-2"><EnquiryForm interest="Airport transfer" transfer /></div>
      </div>
    </Band>
  </>;
}
