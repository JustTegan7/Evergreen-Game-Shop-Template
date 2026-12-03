import Image from "next/image";
import { ReactNode } from "react";
import { Container } from "../layout/Container";
import { brand } from "../../lib/brand";

/** Hero: text-only by default; side-by-side with a photo when brand.heroImage is set. */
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
  const img = brand.heroImage;
  const text = (
    <>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">{eyebrow}</p>
      )}
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance text-[var(--color-foreground)] sm:text-5xl">
        {headline}
      </h1>
      {subhead && <p className="mt-5 text-lg text-pretty text-[var(--color-foreground)]/70">{subhead}</p>}
    </>
  );

  if (!img.src) {
    return (
      <section className="py-20 sm:py-28">
        <Container className="max-w-3xl text-center">
          {text}
          {actions && <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{actions}</div>}
        </Container>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-20">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div>
          {text}
          {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[min(var(--radius),24px)] bg-[var(--color-surface)]">
          <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </Container>
    </section>
  );
}
