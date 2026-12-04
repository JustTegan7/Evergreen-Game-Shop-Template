"use client";

import { MantineProvider } from "@mantine/core";
import { ReactNode } from "react";
import { colorScheme, cssVariablesResolver, theme } from "../lib/theme";

/** Mantine provider with the brand theme. Wraps the whole site in app/layout.tsx. */
export function MantineRoot({ children }: { children: ReactNode }) {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      defaultColorScheme={colorScheme}
      forceColorScheme={colorScheme === "auto" ? undefined : colorScheme}
    >
      {children}
    </MantineProvider>
  );
}
