/**
 * BRAND: how a client site looks. Colors, corner roundness, logo and the
 * hero photo all live here. Fonts are in lib/fonts.ts (Next.js needs them
 * in their own file). Business info (name, phone, hours...) lives in
 * site-config.ts instead.
 */
export const brand = {
  colors: {
    // Game shop default: one dark look (works well for TCG shops, per the
    // playbook). Swap in the shop's own colors per client.
    light: {
      background: "#0f1117",
      foreground: "#f4f4f5",
      surface: "#181b24",
      border: "#2c3140",
      accent: "#f5b301",
      accentForeground: "#111111",
    },
    // null = same look whether the visitor's phone is in light or dark mode.
    dark: null as Palette | null,
  },

  // Corner roundness for buttons, cards and inputs: "0px" square, "6px" soft,
  // "12px" friendly, "999px" pill buttons (cards cap at 24px).
  radius: "10px",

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

/** True for dark hex colors, so form controls match a dark-only brand. */
function isDark(hex: string) {
  const n = parseInt(hex.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/** CSS injected in <head> by app/layout.tsx. */
export function brandCss() {
  const { light, dark } = brand.colors;
  return (
    `:root{${vars(light)}--radius:${brand.radius};color-scheme:${dark ? "light dark" : isDark(light.background) ? "dark" : "light"}}` +
    (dark ? `@media (prefers-color-scheme: dark){:root{${vars(dark)}}}` : "")
  );
}
