// Single source of truth for site/business info.
// When starting a new client build from this template, fill this file in
// FIRST — everything else (metadata, JSON-LD, footer, sitemap) reads from it.

export const siteConfig = {
  // Basics
  businessName: "Client Business Name",
  tagline: "Short one-line description of what they do",
  url: "https://example.com", // no trailing slash

  // Contact
  phone: "", // E.164-ish display format, e.g. "(555) 123-4567"
  email: "",
  address: {
    // Leave street/city/postal blank for a pure service-area business
    // with no public storefront (set serviceArea below instead).
    street: "",
    city: "",
    state: "WA",
    postalCode: "",
  },
  serviceArea: [] as string[], // e.g. ["Snohomish County, WA"]

  // Social — used for JSON-LD `sameAs` and footer links. Leave blank to omit.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    x: "",
    tiktok: "",
    googleBusinessProfile: "",
  },

  // SEO
  defaultTitle: "Client Business Name | Tagline Goes Here",
  titleTemplate: "%s | Client Business Name",
  defaultDescription:
    "Replace with a real 150–160 character description. This is what shows in Google search results, so make it count.",
  ogImage: "/og-image.png", // 1200x630, swap per client
  locale: "en_US",

  // Analytics
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
};

export type SiteConfig = typeof siteConfig;
