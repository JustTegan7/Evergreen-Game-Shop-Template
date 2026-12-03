import { siteConfig } from "./site-config";
import { content } from "./content";

/**
 * Builds LocalBusiness JSON-LD. Render it once in the root layout via:
 *
 *   <script
 *     type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
 *   />
 *
 * The @type comes from the business-type preset (e.g. "HairSalon",
 * "CafeOrCoffeeShop"), since specific types help Google understand the
 * business faster. Portfolio presets use Person markup instead.
 */
export function localBusinessSchema() {
  const hasStreetAddress = Boolean(siteConfig.address.street);

  const sameAs = Object.values(siteConfig.social).filter(Boolean);

  if (content.preset.schemaType === "Person") {
    return {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.businessName,
      description: siteConfig.defaultDescription,
      url: siteConfig.url,
      ...(siteConfig.email ? { email: siteConfig.email } : {}),
      ...(sameAs.length ? { sameAs } : {}),
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": content.preset.schemaType,
    name: siteConfig.businessName,
    description: siteConfig.defaultDescription,
    url: siteConfig.url,
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    ...(hasStreetAddress
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.address.street,
            addressLocality: siteConfig.address.city,
            addressRegion: siteConfig.address.state,
            postalCode: siteConfig.address.postalCode,
            addressCountry: "US",
          },
        }
      : {}),
    ...(siteConfig.serviceArea.length
      ? { areaServed: siteConfig.serviceArea }
      : {}),
    ...(siteConfig.hours.length
      ? {
          openingHoursSpecification: siteConfig.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.dayOfWeek,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** FAQPage markup for the FAQ section (helps Google and AI search answers). */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
