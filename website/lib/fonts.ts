import { Geist } from "next/font/google";

/**
 * FONTS for the client site (the rest of the look is in lib/brand.ts).
 *
 * next/font needs a literal import, so to change a font swap the import
 * line + the call below. Any Google Font works (e.g. `DM_Sans`, `Fraunces`).
 * Leave `headingFont = bodyFont` to load only one font (fastest).
 * For a separate heading font:
 *   import { Geist, Fraunces } from "next/font/google";
 *   export const headingFont = Fraunces({ variable: "--font-heading", subsets: ["latin"] });
 */
export const bodyFont = Geist({ variable: "--font-body", subsets: ["latin"] });
export const headingFont = bodyFont;

/** className for <html>: exposes the font CSS variables. */
export const fontVariables = [bodyFont.variable, headingFont === bodyFont ? "" : headingFont.variable]
  .filter(Boolean)
  .join(" ");
