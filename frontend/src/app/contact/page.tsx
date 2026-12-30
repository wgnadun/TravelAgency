import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { Band, Heading } from "@/components/common/blocks";
import { EnquiryForm } from "@/components/common/enquiry-form";
import { SocialLinks } from "@/components/common/social-icons";
import { Faq } from "@/components/home/faq";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} for help planning a private Sri Lanka trip or requesting a quotation.`,
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { interest } = await searchParams;
  const initialInterest = typeof interest === "string" ? interest.slice(0, 255) : "";
  const { contact } = siteConfig;
  const row = "flex gap-3";
  const icon = "mt-0.5 h-5 w-5 shrink-0 text-brand-700";

  return (
    <>
      <PageHero title="Let's talk about your trip" image="surferSunset" />
      <Band>
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="space-y-4 text-sm text-stone-700">
            <Heading title="Reach us" />
            <p className={row}><MapPin className={icon} />{contact.address}</p>
            {contact.phones.length > 0 && <div className={row}>
              <Phone className={icon} />
              <ul>{contact.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s+/g, "")}`}>{p}</a></li>)}</ul>
            </div>}
            {contact.email && <p className={row}><Mail className={icon} /><a href={`mailto:${contact.email}`} className="break-all">{contact.email}</a></p>}
            {contact.whatsapp && <p className={row}><MessageCircle className={icon} /><a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>}
            {contact.operatingHours && <p className={row}><Clock className={icon} />{contact.operatingHours}</p>}
            <p className="leading-relaxed">Tell us when you might travel, who is coming and one thing you want to do. We’ll reply by email with suggestions for your route.</p>
            {siteConfig.hasSocials && <div className="pt-4">
              <h3 className="mb-3 font-display font-medium text-brand-950">Follow our journeys</h3>
              <SocialLinks tone="light" />
            </div>}
          </div>
          <div id="enquiry" className="order-first scroll-mt-24 lg:order-last lg:col-span-2">
            <EnquiryForm key={initialInterest} interest={initialInterest} />
          </div>
        </div>
      </Band>
      <Faq />
    </>
  );
}
