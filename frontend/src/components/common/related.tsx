import { CardGrid, ContentCard, type CardData } from "./content-card";
import { Band, Heading } from "./blocks";

export function Related({ title, items }: { title: string; items: CardData[] }) {
  return (
    <Band className="bg-sand">
      <Heading eyebrow="Keep exploring" title={title} />
      <CardGrid>
        {items.map((item) => (
          <ContentCard key={item.href} {...item} />
        ))}
      </CardGrid>
    </Band>
  );
}
