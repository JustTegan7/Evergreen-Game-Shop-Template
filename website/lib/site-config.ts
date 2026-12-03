import type { BusinessType } from "./presets";
import type { Faq, SectionKey, ServiceItem } from "./presets/types";

// Single source of truth for site/business info.
// Look and feel (colors, fonts, logo) lives in lib/brand.ts.
// When starting a new client build from this template, fill this file in
// FIRST — everything else (metadata, JSON-LD, footer, sitemap) reads from it.

// Live web address. Set NEXT_PUBLIC_SITE_URL once the client's real domain
// is connected. Until then it falls back to the Vercel production address,
// so canonical tags, the sitemap and the address visitors see all match.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  // Kind of business. Picks the homepage sections, wording, sample content
  // and Google business category from lib/presets/index.ts. Options:
  // "general", "coffee-shop", "hair-salon", "trades", "auto-detailing",
  // "church-nonprofit", "boutique", "restaurant", "game-hobby",
  // "portfolio", "artist-photographer"
  businessType: "game-hobby" as BusinessType,

  // Basics
  businessName: "Client Business Name",
  tagline: "Short one-line description of what they do",
  url: siteUrl.replace(/\/$/, ""), // no trailing slash

  // Contact
  // Shown as a tap-to-call button in the header and in the footer.
  // 555-01xx is a reserved fake number: REPLACE with the client's real one.
  phone: "(555) 555-0123",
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
  // Game shops have a storefront: fill in the street address above so maps,
  // directions and Google all point to the door.

  // Hours: shown in the footer and sent to Google in the JSON-LD.
  // Use 24h times. For appointment-only businesses, set hours to [] and
  // fill hoursNote instead (e.g. "By appointment").
  hours: [
    {
      label: "Mon to Fri",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    { label: "Sat", dayOfWeek: ["Saturday"], opens: "10:00", closes: "14:00" },
  ],
  hoursNote: "", // e.g. "By appointment" or "Closed Sundays"

  // Reviews: paste real Google reviews here (with the customer's okay).
  // Placeholders below are obviously fake on purpose so they never ship.
  reviews: [
    { quote: "Replace with a real customer review from Google.", name: "Customer name", detail: "Google review" },
    { quote: "Short, specific reviews work best. Mention the service and the result.", name: "Customer name", detail: "Google review" },
    { quote: "Three reviews is plenty. Swap in new ones as they come in.", name: "Customer name", detail: "Google review" },
  ] as { quote: string; name: string; detail?: string }[],
  googleReviewsUrl: "", // link to the client's Google reviews, shown under the reviews

  // Page content. Anything left undefined uses the preset's SAMPLE copy
  // for this businessType (and the launch check will flag it). Fill these
  // in with the client's real content.
  content: {
    hero: undefined as { eyebrow: string; headline: string; subhead: string } | undefined,
    cta: undefined as { label: string; href: string } | undefined,
    services: undefined as { heading: string; description: string; items: ServiceItem[] } | undefined,
    faqs: undefined as Faq[] | undefined,
    about: undefined as { heading: string; body: string } | undefined,
    // Reorder or remove homepage sections (hero is always first).
    sections: undefined as SectionKey[] | undefined,
  },

  // Photos (files in public/images/). Empty lists show labeled placeholder tiles.
  gallery: [] as { src: string; alt: string }[],
  beforeAfter: [] as { before: string; after: string; alt: string; caption?: string }[],

  // Online booking link (Juniper, Square, Calendly...). Blank = the booking
  // section sends people to the contact form instead.
  bookingUrl: "",

  // Evergreen products. Growth + Elite plans include Juniper or Grove;
  // Helcim online payments are Growth + Elite only. See docs/INTEGRATIONS.md.
  integrations: {
    // Juniper: booking. Turns every booking button into the client's Juniper
    // booking page. embed: true also shows the booking page inside the site.
    juniper: { enabled: false, bookingUrl: "", embed: false },
    // Grove: CRM. Contact form leads are also sent to Grove
    // (set GROVE_WEBHOOK_URL + GROVE_API_KEY in Vercel).
    grove: { enabled: false },
    // Helcim: online payments. paymentUrl = the client's Helcim hosted
    // payment page or invoice link. Adds a "Pay online" link + section.
    helcim: { enabled: false, paymentUrl: "", label: "Pay online" },
  },

  // What the map shows. Blank = uses the street address, then the service area.
  mapQuery: "",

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
  // Leave blank to use the auto-generated share image (app/opengraph-image.tsx,
  // built from businessName + tagline). Set to e.g. "/og-image.png" to use a
  // custom 1200x630 image placed in public/.
  ogImage: "",
  locale: "en_US",

  // Evergreen footer credit ("Site by Evergreen Digital", bottom right).
  // clientSlug labels this site in Evergreen's GA4 (e.g. "barclays-salon").
  // Mention the credit in the client agreement; remove only on request.
  showEvergreenCredit: true,
  clientSlug: "client-site",

  // Analytics
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
};

export type SiteConfig = typeof siteConfig;
