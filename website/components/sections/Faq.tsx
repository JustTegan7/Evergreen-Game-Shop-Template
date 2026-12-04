import { Accordion, AccordionControl, AccordionItem, AccordionPanel } from "@mantine/core";
import { content } from "../../lib/content";
import { faqSchema } from "../../lib/structured-data";
import { Section } from "./Section";

/** FAQ accordion (Mantine Accordion; answers stay in the HTML) + FAQPage markup for Google and AI search. */
export function Faq() {
  const faqs = content.faqs;
  if (!faqs.length) return null;
  return (
    <Section id="faq" eyebrow="FAQ" heading="Common questions">
      <Accordion keepMounted keepMountedMode="display-none" variant="separated" className="mx-auto max-w-2xl" chevronPosition="right">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="bg-[var(--color-surface)]">
            <AccordionControl className="font-medium">{f.q}</AccordionControl>
            <AccordionPanel className="text-[var(--color-foreground)]/70">{f.a}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)).replace(/</g, "\\u003c") }}
      />
    </Section>
  );
}
