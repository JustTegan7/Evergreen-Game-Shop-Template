export type SectionKey =
  | "services"
  | "gallery"
  | "beforeAfter"
  | "reviews"
  | "booking"
  | "faq"
  | "about"
  | "map"
  | "payments"
  | "contact";

export type ServiceItem = { name: string; description: string; price?: string };
export type Faq = { q: string; a: string };

export type Preset = {
  label: string;
  /** schema.org type sent to Google. "Person" switches to Person markup (portfolios). */
  schemaType: string;
  /** Main call-to-action button in the hero and header menu. */
  cta: { label: string; href: string };
  hero: { eyebrow: string; headline: string; subhead: string };
  services: { heading: string; description: string; items: ServiceItem[] };
  faqs: Faq[];
  about: { heading: string; body: string };
  /** Homepage section order (the hero is always first). */
  sections: SectionKey[];
  /** Pages this kind of business usually needs once it outgrows one page. */
  suggestedPages: string[];
};
