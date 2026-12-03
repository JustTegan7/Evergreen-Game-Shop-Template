import { siteConfig } from "../../lib/site-config";
import { Section } from "./Section";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

/** Before/after comparisons from siteConfig.beforeAfter (placeholder pair until photos are added). */
export function BeforeAfter() {
  const pairs = siteConfig.beforeAfter.length
    ? siteConfig.beforeAfter
    : [{ before: "", after: "", alt: "sample project", caption: "Add before/after photos in site-config.ts" }];
  return (
    <Section id="results" eyebrow="Real results" heading="Before & after" description="Drag the slider to compare.">
      <div className={pairs.length > 1 ? "grid gap-8 md:grid-cols-2" : "mx-auto max-w-2xl"}>
        {pairs.map((p, i) => (
          <figure key={i}>
            <BeforeAfterSlider before={p.before || undefined} after={p.after || undefined} alt={p.alt} />
            {p.caption && <figcaption className="mt-3 text-sm text-[var(--color-foreground)]/70">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Section>
  );
}
