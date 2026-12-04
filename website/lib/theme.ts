import {
  Accordion,
  Button,
  Card,
  Collapse,
  createTheme,
  defaultVariantColorsResolver,
  NativeSelect,
  Paper,
  Textarea,
  TextInput,
  type CSSVariablesResolver,
  type MantineColorsTuple,
  type VariantColorsResolver,
} from "@mantine/core";
import { brand, type Palette } from "./brand";
export { colorScheme } from "./color-scheme";

/**
 * MANTINE THEME, built from lib/brand.ts. Don't edit per client: change
 * brand.ts (colors, radius) and lib/fonts.ts, and this follows automatically.
 * Used only by components/MantineRoot.tsx.
 */

// Tiny hex mixer so we don't ship a color library to the browser.
function mix(hex: string, target: string, amount: number) {
  const parse = (h: string) => {
    const s = h.replace("#", "");
    const full = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.slice(0, 6);
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  };
  const a = parse(hex);
  const b = parse(target);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, "0")).join("");
}

// 10 shades with the brand accent exactly at index 6 (Mantine's default shade).
function shades(accent: string): MantineColorsTuple {
  const tints = [0.92, 0.82, 0.66, 0.5, 0.32, 0.16].map((t) => mix(accent, "#ffffff", t));
  const darks = [0.12, 0.24, 0.36].map((t) => mix(accent, "#000000", t));
  return [...tints, accent, ...darks] as unknown as MantineColorsTuple;
}

const px = parseFloat(brand.radius) || 0;
const cardRadius = Math.min(px, 24);
const inputRadius = Math.min(px, 12);
const light = brand.colors.light;
const dark = brand.colors.dark ?? light;

// Mantine's "dark" gray scale, rebuilt from the brand's dark palette so
// inputs, drawers and hover states match the site instead of Mantine's grays.
const darkScale = [
  dark.foreground,
  mix(dark.foreground, dark.background, 0.15),
  mix(dark.foreground, dark.background, 0.35),
  mix(dark.foreground, dark.background, 0.55),
  dark.border,
  mix(dark.border, dark.surface, 0.5),
  dark.surface,
  dark.background,
  mix(dark.background, "#000000", 0.2),
  mix(dark.background, "#000000", 0.4),
] as unknown as MantineColorsTuple;

/** Brand-colored filled buttons use the brand's own text color (accentForeground). */
const variantColorResolver: VariantColorsResolver = (input) => {
  const result = defaultVariantColorsResolver(input);
  if (input.variant === "filled" && (!input.color || input.color === "brand")) {
    return { ...result, color: "var(--mantine-primary-color-contrast)" };
  }
  return result;
};

export const theme = createTheme({
  primaryColor: "brand",
  primaryShade: 6,
  colors: { brand: shades(light.accent), dark: darkScale },
  defaultRadius: px,
  fontFamily: "var(--font-body), Arial, Helvetica, sans-serif",
  headings: { fontFamily: "var(--font-heading, var(--font-body)), Arial, Helvetica, sans-serif", fontWeight: "700" },
  cursorType: "pointer",
  focusRing: "auto",
  variantColorResolver,
  components: {
    Button: Button.extend({ defaultProps: { size: "md" } }),
    Card: Card.extend({ defaultProps: { radius: cardRadius, withBorder: true, padding: "lg" } }),
    Paper: Paper.extend({ defaultProps: { radius: cardRadius } }),
    // size md = 16px text, so iPhones don't zoom into fields.
    TextInput: TextInput.extend({ defaultProps: { size: "md", radius: inputRadius } }),
    Textarea: Textarea.extend({ defaultProps: { size: "md", radius: inputRadius } }),
    NativeSelect: NativeSelect.extend({ defaultProps: { size: "md", radius: inputRadius } }),
    Accordion: Accordion.extend({ defaultProps: { radius: cardRadius } }),
    // Keep collapsed content (FAQ answers) in the server HTML so Google can read it.
    Collapse: Collapse.extend({ defaultProps: { keepMountedMode: "display-none" } }),
  },
});

const schemeVars = (p: Palette) => ({
  "--mantine-color-body": p.background,
  "--mantine-color-text": p.foreground,
  "--mantine-color-default-border": p.border,
  "--mantine-color-default-hover": p.surface,
  "--mantine-primary-color-filled": p.accent,
  "--mantine-primary-color-filled-hover": mix(p.accent, "#000000", 0.1),
  "--mantine-color-brand-filled": p.accent,
  "--mantine-color-brand-filled-hover": mix(p.accent, "#000000", 0.1),
  "--mantine-primary-color-contrast": p.accentForeground,
  "--mantine-color-anchor": p.accent,
});

/** Maps the brand palette onto Mantine's light/dark CSS variables. */
export const cssVariablesResolver: CSSVariablesResolver = () => ({
  // 44px buttons: comfortable tap target on phones.
  variables: { "--button-height-md": "2.75rem" },
  light: schemeVars(light),
  dark: schemeVars(dark),
});
