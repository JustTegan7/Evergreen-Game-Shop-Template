import { content } from "../../lib/content";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" heading={content.about.heading}>
      <p className="mx-auto max-w-2xl text-center text-pretty text-[var(--color-foreground)]/70">{content.about.body}</p>
    </Section>
  );
}
