import { ReactNode } from "react";
import { Container } from "../layout/Container";

/** Top of every inner page: eyebrow, h1, intro answer (answer-first for Google + AI search). */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-[var(--color-border)] py-12 sm:py-16">
      <Container className="max-w-3xl">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">{eyebrow}</p>}
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 text-lg text-pretty opacity-80">{intro}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}
