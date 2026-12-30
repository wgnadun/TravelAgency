import type { Metadata } from "next";
import { LegalPage } from "@/components/common/legal-page";

export const metadata: Metadata = { title: "Terms of Booking" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Booking"
      sections={[
        ["Enquiries and quotations", "Sending an enquiry does not create a booking. A booking is made only when we confirm it in writing."],
        ["Deposits and balance", "Check your quotation for the currency, deposit, balance due date and payment instructions. Ask for clarification of any separate activity, ticket or transfer costs before paying."],
        ["Refund requests", "Send the trip name, booking reference and requested change in writing. Ask for a breakdown of supplier charges, the refundable balance and expected processing time before cancelling."],
        ["Changes and cancellations", "Cancellation and amendment charges are stated in your quotation and may depend on hotel and supplier conditions."],
        ["Travel documents and insurance", "You are responsible for valid passports, visas and health requirements. We strongly recommend comprehensive travel insurance."],
        ["Itinerary changes", "Weather, road conditions, closures or wildlife rules may require changes. We will offer suitable alternatives where possible."],
      ]}
    />
  );
}
