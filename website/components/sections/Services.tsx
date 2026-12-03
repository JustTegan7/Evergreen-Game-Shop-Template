import { content } from "../../lib/content";
import { Section } from "./Section";
import { Card } from "../ui/Card";

/** Services / menu / packages with optional starting prices. */
export function Services() {
  const s = content.services;
  if (!s.items.length) return null;
  return (
    <Section id="services" eyebrow="What we offer" heading={s.heading} description={s.description}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {s.items.map((item) => (
          <Card key={item.name} className="flex flex-col">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="min-w-0 font-semibold [overflow-wrap:anywhere]">{item.name}</h3>
              {item.price && (
                <p className="shrink-0 whitespace-nowrap font-semibold text-[var(--color-accent)]">{item.price}</p>
              )}
            </div>
            <p className="mt-2 text-sm [overflow-wrap:anywhere] text-[var(--color-foreground)]/70">{item.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
