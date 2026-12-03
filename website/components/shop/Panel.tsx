import { ReactNode } from "react";

export const panel = "rounded-[min(var(--radius),24px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8";

/** Titled block used across the game shop pages. */
export function Block({ id, title, intro, children }: { id?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-h` : undefined} className="py-10 sm:py-12">
      <h2 id={id ? `${id}-h` : undefined} className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {intro && <p className="mt-2 max-w-2xl opacity-80">{intro}</p>}
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}

/** Shown on a page whose links the shop hasn't filled in yet. */
export function NotSetUp({ children }: { children: ReactNode }) {
  return <p className="rounded-md border border-dashed border-[var(--color-border)] p-4 text-sm opacity-80" data-sample="true">{children}</p>;
}
