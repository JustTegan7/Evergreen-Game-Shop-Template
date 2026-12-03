import { siteConfig } from "../../lib/site-config";
import { Section } from "./Section";
import { ButtonLink } from "../ui/Button";
import { CallLink } from "../CallLink";

/** Booking call-to-action. Opens siteConfig.bookingUrl, or falls back to the contact form. */
export function Booking() {
  const url = siteConfig.bookingUrl;
  return (
    <Section id="booking" eyebrow="Book online" heading="Ready when you are" description="Pick a time that works for you. It takes less than a minute.">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {url ? (
          <ButtonLink href={url} target="_blank" rel="noopener noreferrer" data-lead="booking">
            Book now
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
