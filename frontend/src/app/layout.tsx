import type { Metadata, Viewport } from "next";
import { Allura, DM_Sans, Fraunces } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { WhatsAppFloatingButton } from "@/components/common/whatsapp-button";
import { PageTransition } from "@/components/common/page-transition";
import { RevealObserver } from "@/components/common/reveal-observer";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const heading = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--font-heading" });
const greeting = Allura({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-greeting" });

export const viewport: Viewport = {
  themeColor: "#041f26",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Authentic Island Journeys in Sri Lanka`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Sri Lanka Tours",
    "Ceylon Cinnamon and Spice Garden Tours",
    "Sri Lanka Luxury Travel",
    "Sri Lanka Travel Agency",
    "Bespoke Sri Lanka Itineraries",
    "Sri Lanka Wildlife Safari",
    "Cultural Triangle Sri Lanka",
    "Private Chauffeur Sri Lanka",
    "Ceylon Asiri",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Luxury Sri Lanka Tours`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const agency = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: siteConfig.name,
    url: siteConfig.url,
    areaServed: "Sri Lanka",
    description: siteConfig.description,
    sameAs: Object.values(siteConfig.socials).filter(Boolean),
  };

  return (
    <html lang="en" className={`${body.variable} ${heading.variable} ${greeting.variable}`} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col font-sans antialiased text-stone-900">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(agency).replace(/</g, "\\u003c") }} />
        <Header />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <RevealObserver />
      </body>
    </html>
  );
}
