/**
 * BRAND: how a client site looks. Colors, corner roundness, logo and the
 * hero photo all live here. Fonts are in lib/fonts.ts (Next.js needs them
 * in their own file). Business info (name, phone, hours...) lives in
 * site-config.ts instead.
 */
export const brand = {
  colors: {
    light: {
      background: "#ffffff",
      foreground: "#171717",
      surface: "#f7f7f7",
      border: "#e5e5e5",
      accent: "#2563eb",
      accentForeground: "#ffffff",
    },
    // Set dark to null to keep the light colors even when a visitor's phone
    // is in dark mode (best for brands built around one look).
    dark: {
      background: "#0a0a0a",
      foreground: "#ededed",
      surface: "#171717",
      border: "#262626",
      accent: "#3b82f6",
      accentForeground: "#ffffff",
    } as Palette | null,
  },

  // Corner roundness for buttons, cards and inputs: "0px" square, "6px" soft,
  // "12px" friendly, "999px" pill buttons (cards cap at 24px).
  radius: "6px",

  // Logo in public/ (SVG or PNG). Leave src blank to show the business name
  // as text. width/height are the file's real size, used to avoid layout jump.
  logo: { src: "", alt: "", width: 160, height: 40 },

  // Big photo next to the hero headline. Leave src blank for a text-only hero.
  heroImage: { src: "", alt: "" },
};

export type Palette = {
  background: string;
  foreground: string;
  surface: string;
  border: string;
  accent: string;
  accentForeground: string;
};

const vars = (p: Palette) =>
  `--color-background:${p.background};--color-foreground:${p.foreground};--color-surface:${p.surface};--color-border:${p.border};--color-accent:${p.accent};--color-accent-foreground:${p.accentForeground};`;

/** CSS injected in <head> by app/layout.tsx. */
export function brandCss() {
  const { light, dark } = brand.colors;
  return (
    `:root{${vars(light)}--radius:${brand.radius};color-scheme:${dark ? "light dark" : "light"}}` +
    (dark ? `@media (prefers-color-scheme: dark){:root{${vars(dark)}}}` : "")
  );
}
