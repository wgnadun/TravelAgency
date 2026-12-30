import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { destinations } from "@/data/destinations";
import { activities } from "@/data/experiences";
import { dayTours } from "@/data/day-tours";
import { posts } from "@/data/posts";
import { packages } from "@/data/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "", "/about", "/why-us", "/destinations", "/activities", "/wildlife", "/packages", "/day-tours",
    "/tailor-made", "/blogs", "/transport", "/reviews", "/contact", "/privacy", "/terms",
    "/spices", "/travel-guide", "/airport-transfers", "/credits",
    ...activities.map((a) => "/activities/" + a.slug),
    ...dayTours.map((d) => "/day-tours/" + d.slug),
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...packages.map((p) => `/packages/${p.slug}`),
    ...posts.map((p) => `/blogs/${p.slug}`),
  ];

  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));
}
