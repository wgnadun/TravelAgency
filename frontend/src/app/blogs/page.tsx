import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { CardGrid, ContentCard } from "@/components/common/content-card";
import { Band } from "@/components/common/blocks";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Travel Blog",
  description: "Practical guides for planning a trip to Sri Lanka.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHero eyebrow="Blogs" title="Notes from the island" image="deer" />
      <Band>
        <CardGrid>
          {posts.map((p) => (
            <ContentCard key={p.slug} href={`/blogs/${p.slug}`} title={p.title} eyebrow={p.category} description={p.excerpt} image={p.image} linkLabel="Read article" />
          ))}
        </CardGrid>
      </Band>
    </>
  );
}
