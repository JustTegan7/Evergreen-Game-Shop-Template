import { siteConfig } from "./site-config";

/**
 * Builds LocalBusiness JSON-LD. Render it once in the root layout via:
 *
 *   <script
 *     type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
 *   />
 *
 * Swap "LocalBusiness" for a more specific type (e.g. "HomeAndConstructionBusiness",
 * "HairSalon", "AutoRepair") when the client's industry has a matching schema.org type —
 * more specific types tend to help search engines understand the business faster.
 */
export function localBusinessSchema() {
  const hasStreetAddress = Boolean(siteConfig.address.street);

  const sameAs = Object.values(siteConfig.social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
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
