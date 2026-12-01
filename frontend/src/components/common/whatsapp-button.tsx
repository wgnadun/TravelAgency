import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppFloatingButton() {
  const cleanNumber = siteConfig.contact.whatsapp.replace(/[^0-9]/g, "");

  return (
    <a
      href={`https://wa.me/${cleanNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-200 group"
    >
      <MessageCircle className="h-7 w-7 fill-white stroke-[#25D366]" />
      <span className="sr-only">Contact us on WhatsApp</span>
    </a>
  );
}
