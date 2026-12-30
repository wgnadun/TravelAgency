import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const whatsappNumber = siteConfig.contact.whatsapp.replace(/\D/g, "");
export const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("fill-current", className)}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

const platforms = {
  whatsapp: {
    label: "WhatsApp",
    hover: "hover:bg-[#25D366]",
    icon: <WhatsAppIcon className="h-4 w-4" />,
  },
  facebook: {
    label: "Facebook",
    hover: "hover:bg-[#1877F2]",
    icon: <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.77-3.89 1.1 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />,
  },
  instagram: {
    label: "Instagram",
    hover: "hover:bg-[linear-gradient(45deg,#f09433,#dc2743,#bc1888)]",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" />
      </g>
    ),
  },
  youtube: {
    label: "YouTube",
    hover: "hover:bg-[#FF0000]",
    icon: <path d="M23 12s0-3.2-.4-4.7a2.9 2.9 0 0 0-2-2C18.9 4.8 12 4.8 12 4.8s-6.9 0-8.6.5a2.9 2.9 0 0 0-2 2C1 8.8 1 12 1 12s0 3.2.4 4.7a2.9 2.9 0 0 0 2 2c1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5a2.9 2.9 0 0 0 2-2c.4-1.5.4-4.7.4-4.7ZM9.8 15V9l5.7 3-5.7 3Z" />,
  },
  tiktok: {
    label: "TikTok",
    hover: "hover:bg-black",
    icon: <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.7a7.9 7.9 0 0 0 4.6 1.5V6.8A4.6 4.6 0 0 1 16.6 2Z" />,
  },
  linkedin: {
    label: "LinkedIn",
    hover: "hover:bg-[#0A66C2]",
    icon: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 10h4v11H3V10Zm6 0h3.8v1.5h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.4 2.5 4.4 5.8V21h-4v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21H9V10Z" />,
  },
};

type Platform = keyof typeof platforms;

/** Icons for every platform that has a URL in siteConfig.socials, plus WhatsApp. */
export function SocialLinks({
  className,
  tone = "dark",
}: {
  className?: string;
  /** "dark" for dark backgrounds, "light" for light ones. */
  tone?: "dark" | "light";
}) {
  if (!siteConfig.hasSocials) return null;
  const urls: Record<Platform, string> = { whatsapp: whatsappUrl, ...siteConfig.socials };

  return (
    <ul aria-label="Social media" className={cn("flex flex-wrap gap-2.5", className)}>
      {(Object.keys(platforms) as Platform[])
        .filter((key) => urls[key])
        .map((key) => {
          const { label, hover, icon } = platforms[key];
          return (
            <li key={key}>
              <a
                href={urls[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                title={label}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-transparent hover:text-white",
                  tone === "dark" ? "border-white/25 text-white" : "border-stone-300 text-brand-700",
                  hover,
                )}
              >
                {key === "whatsapp" ? (
                  icon
                ) : (
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    {icon}
                  </svg>
                )}
              </a>
            </li>
          );
        })}
    </ul>
  );
}
