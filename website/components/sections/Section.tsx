import { ReactNode } from "react";
import { Container } from "../layout/Container";

/**
 * Generic section wrapper — every homepage block (Hero, Work, Reviews,
 * Services/Packages, About, Contact) should use this so vertical rhythm
 * and heading structure stay consistent across every client build.
 */
export function Section({
  id,
  eyebrow,
  heading,
  description,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <Container reveal>
        {(eyebrow || heading || description) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && (
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                {eyebrow}
              </p>
            )}
            {heading && (
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-foreground)] sm:text-4xl">
                {heading}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-[var(--color-foreground)]/70">{description}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
