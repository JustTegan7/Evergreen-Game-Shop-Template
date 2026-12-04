import { brand } from "./brand";

/** True for dark hex colors (used for dark-only brands). */
function isDark(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.replace("#", "").padEnd(6, "0").slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/**
 * Mantine color scheme. "auto" follows the visitor's phone/computer setting.
 * Single-look brands (brand.colors.dark = null) stay in their one look:
 * dark if the background color is dark, otherwise light.
 * Kept out of lib/theme.ts so server components can import it.
 */
export const colorScheme: "auto" | "light" | "dark" = brand.colors.dark
  ? "auto"
  : isDark(brand.colors.light.background)
    ? "dark"
    : "light";
