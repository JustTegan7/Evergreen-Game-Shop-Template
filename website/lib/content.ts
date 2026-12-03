import { siteConfig } from "./site-config";
import { presets } from "./presets";
import type { Preset } from "./presets/types";

/**
 * The homepage content actually used: the client's own content from
 * site-config.ts where filled in, otherwise the business-type preset's
 * sample copy. `placeholderFields` lists what still uses sample copy, so
 * the launch check can flag it before a client site goes live.
 */
const preset: Preset = presets[siteConfig.businessType] ?? presets.general;
const own = siteConfig.content;

export const content = {
  preset,
  hero: own.hero ?? preset.hero,
  cta: own.cta ?? preset.cta,
  services: own.services ?? preset.services,
  faqs: own.faqs ?? preset.faqs,
  about: own.about ?? preset.about,
  sections: own.sections ?? preset.sections,
};

export const placeholderFields = (["hero", "services", "faqs", "about"] as const).filter(
  (k) => own[k] === undefined && !(k === "faqs" && preset.faqs.length === 0)
);

/** Address or area string for the map + directions link. */
export function mapQuery() {
  const a = siteConfig.address;
  if (siteConfig.mapQuery) return siteConfig.mapQuery;
  if (a.street) return [a.street, a.city, a.state, a.postalCode].filter(Boolean).join(", ");
  if (siteConfig.serviceArea.length) return siteConfig.serviceArea[0];
  return "";
}
