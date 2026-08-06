import { ReactNode } from "react";
import { Container } from "../layout/Container";

export function Hero({
  eyebrow,
  headline,
  subhead,
  actions,
}: {
  eyebrow?: string;
  headline: string;
  subhead?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-3xl text-center">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">{eyebrow}</p>
        )}
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-5xl">
          {headline}
        </h1>
        {subhead && <p className="mt-5 text-lg text-[var(--color-foreground)]/70">{subhead}</p>}
        {actions && <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{actions}</div>}
      </Container>
    </section>
  );
}
