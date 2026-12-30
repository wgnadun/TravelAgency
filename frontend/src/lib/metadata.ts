import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getImage, type ImageKey } from "@/data/images";

export function pageMeta(path: string, title: string, description: string, image?: ImageKey): Metadata {
  const url = new URL(path, siteConfig.url).href;
  const photo = getImage(image ?? "sigiriya");
  const images = [{ url: new URL(photo.src, siteConfig.url).href, alt: photo.alt }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images, siteName: siteConfig.name, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
