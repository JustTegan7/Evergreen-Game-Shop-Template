import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[min(var(--radius),24px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 ${className}`}
    >
      {children}
    </div>
  );
}
