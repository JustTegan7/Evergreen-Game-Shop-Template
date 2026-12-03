import { content } from "../../lib/content";
import { faqSchema } from "../../lib/structured-data";
import { Section } from "./Section";

/** FAQ accordion (native <details>, no JS) + FAQPage markup for Google and AI search. */
export function Faq() {
  const faqs = content.faqs;
  if (!faqs.length) return null;
  return (
    <Section id="faq" eyebrow="FAQ" heading="Common questions">
      <div className="mx-auto max-w-2xl divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="press flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="shrink-0 text-xl leading-none text-[var(--color-accent)] transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="pb-4 text-[var(--color-foreground)]/70">{f.a}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)).replace(/</g, "\\u003c") }}
      />
    </Section>
  );
}
