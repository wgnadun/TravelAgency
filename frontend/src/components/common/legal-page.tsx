import { PageHero } from "@/components/common/page-hero";
import { Band } from "@/components/common/blocks";
import { siteConfig } from "@/config/site";

export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} />
      <Band>
        <div className="mx-auto max-w-3xl space-y-7">
          {sections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="font-display text-xl font-medium">{heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{body}</p>
            </section>
          ))}
          <p className="text-sm text-stone-600">
            Questions? Email <a className="underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          </p>
        </div>
      </Band>
    </>
  );
}
