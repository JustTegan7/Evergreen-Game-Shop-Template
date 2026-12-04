import { Badge, SimpleGrid } from "@mantine/core";
import { content } from "../../lib/content";
import { Section } from "./Section";
import { Card } from "../ui/Card";

/** Services / menu / packages with optional starting prices. */
export function Services() {
  const s = content.services;
  if (!s.items.length) return null;
  return (
    <Section id="services" eyebrow="What we offer" heading={s.heading} description={s.description}>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {s.items.map((item) => (
          <Card key={item.name} className="flex flex-col">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="min-w-0 font-semibold [overflow-wrap:anywhere]">{item.name}</h3>
              {item.price && (
                <Badge variant="light" size="lg" className="shrink-0 normal-case">
                  {item.price}
                </Badge>
              )}
            </div>
            <p className="mt-2 text-sm [overflow-wrap:anywhere] text-[var(--color-foreground)]/70">{item.description}</p>
          </Card>
        ))}
      </SimpleGrid>
    </Section>
  );
}
