import { Card as MantineCard } from "@mantine/core";
import { ReactNode } from "react";

/** Brand card on Mantine's Card: surface color, border, radius capped at 24px (lib/theme.ts). */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <MantineCard className={`bg-[var(--color-surface)] ${className}`} bd="1px solid var(--color-border)">
      {children}
    </MantineCard>
  );
}
