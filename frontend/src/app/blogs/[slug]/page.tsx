import { pageMeta } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/common/page-hero";
import { Band, CtaBand } from "@/components/common/blocks";
import { getPost, posts } from "@/data/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? pageMeta("/blogs/" + post.slug, post.title, post.excerpt, post.image) : {};
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} intro={post.excerpt} image={post.image} />
      <Band>
        <article className="mx-auto max-w-3xl space-y-8">
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl font-medium text-stone-900">{s.heading}</h2>
              <p className="mt-2 leading-relaxed text-stone-600">{s.body}</p>
            </section>
          ))}
          <Link className="block font-semibold text-brand-700 underline" href={({
            "spice-markets": "/spices", "family-trip": "/packages/family-safari", "trip-costs": "/packages",
            "hill-country-train-guide": "/packages/tea-country-rail", "responsible-wildlife-safari": "/wildlife",
          } as Record<string, string>)[post.slug] ?? "/destinations#seasons"}>Explore related trip ideas →</Link>
          <Link href="/blogs" className="text-sm font-semibold text-brand-700">← All articles</Link>
        </article>
      </Band>
      <CtaBand />
    </>
  );
}
