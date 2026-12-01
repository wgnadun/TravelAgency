import type { Metadata } from "next";
import { LegalPage } from "@/components/common/legal-page";

export const metadata: Metadata = { title: "Terms of Booking" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Booking"
      sections={[
        ["Enquiries and quotations", "Sending an enquiry does not create a booking. A booking is made only when we confirm it in writing."],
        ["Prices and payment", "Prices, inclusions, deposit and payment dates are set out in your written quotation."],
        ["Changes and cancellations", "Cancellation and amendment charges are stated in your quotation and may depend on hotel and supplier conditions."],
        ["Travel documents and insurance", "You are responsible for valid passports, visas and health requirements. We strongly recommend comprehensive travel insurance."],
        ["Itinerary changes", "Weather, road conditions, closures or wildlife rules may require changes. We will offer suitable alternatives where possible."],
      ]}
    />
  );
}
