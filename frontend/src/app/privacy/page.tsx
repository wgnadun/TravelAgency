import type { Metadata } from "next";
import { LegalPage } from "@/components/common/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["What we collect", "The details you enter in our enquiry forms, such as your name, email, phone number, country, travel dates, group size and message."],
        ["How we use it", "To respond to your enquiry, prepare quotations and arrange travel you ask us to book."],
        ["Sharing", "We share what is necessary with hotels, transport and activity providers to deliver your booking, or where the law requires it. We do not sell your information."],
        ["Saved tours", "Your shortlist is stored in this browser. Removing a trip clears it from the shortlist. A shared comparison link contains only the tour names in URL form."],
        ["Your rights", "You can ask us to view, correct or delete your information at any time."],
      ]}
    />
  );
}
