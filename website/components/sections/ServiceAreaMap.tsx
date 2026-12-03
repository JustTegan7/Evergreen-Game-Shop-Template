import { siteConfig } from "../../lib/site-config";
import { mapQuery } from "../../lib/content";
import { Section } from "./Section";
import { ButtonLink } from "../ui/Button";

/**
 * Map + directions. Uses a keyless Google Maps embed that loads lazily
 * (only when scrolled near), so it doesn't slow down the first screen.
 * Hidden when there's no address, service area or mapQuery.
 */
export function ServiceAreaMap() {
  const q = mapQuery();
  if (!q) return null;
  const hasAddress = Boolean(siteConfig.address.street);
  const encoded = encodeURIComponent(q);
  return (
    <Section
      id="map"
      eyebrow={hasAddress ? "Visit us" : "Where we work"}
      heading={hasAddress ? "Find us" : "Service area"}
      description={hasAddress ? q : siteConfig.serviceArea.length ? `Proudly serving ${siteConfig.serviceArea.join(", ")}.` : undefined}
    >
      <div className="overflow-hidden rounded-[min(var(--radius),24px)] border border-[var(--color-border)]">
        <iframe
          title={`Map of ${q}`}
          src={`https://www.google.com/maps?q=${encoded}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-72 w-full sm:h-96"
        />
      </div>
      {hasAddress && (
        <div className="mt-6 text-center">
          <ButtonLink
            href={`https://www.google.com/maps/dir/?api=1&destination=${encoded}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            data-lead="map_directions"
            data-lead-type="directions"
          >
            Get directions
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
