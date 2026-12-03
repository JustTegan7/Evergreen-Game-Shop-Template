import { siteConfig } from "../../lib/site-config";
import { bookingEmbedUrl, bookingUrl } from "../../lib/integrations";
import { Section } from "./Section";
import { ButtonLink } from "../ui/Button";
import { CallLink } from "../CallLink";

/**
 * Booking call-to-action. Uses Juniper when switched on (optionally embedded),
 * then siteConfig.bookingUrl, then falls back to the contact form.
 */
export function Booking() {
  const url = bookingUrl();
  const embed = bookingEmbedUrl();
  return (
    <Section id="booking" eyebrow="Book online" heading="Ready when you are" description="Pick a time that works for you. It takes less than a minute.">
      {embed && (
        <div className="mb-8 overflow-hidden rounded-[min(var(--radius),24px)] border border-[var(--color-border)]">
          <iframe title="Book an appointment" src={embed} loading="lazy" className="block h-[42rem] w-full" />
        </div>
      )}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {url ? (
          <ButtonLink href={url} target="_blank" rel="noopener noreferrer" data-lead="booking_section" data-lead-type="booking">
            {embed ? "Open booking in a new tab" : "Book now"}
          </ButtonLink>
        ) : (
          <ButtonLink href="#contact">Request an appointment</ButtonLink>
        )}
        <CallLink source="booking_call" className="text-sm font-medium underline underline-offset-4">
          Or call {siteConfig.phone}
        </CallLink>
      </div>
    </Section>
  );
}
