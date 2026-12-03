import { siteConfig } from "../../lib/site-config";
import { paymentUrl } from "../../lib/integrations";
import { Section } from "./Section";
import { ButtonLink } from "../ui/Button";

/** "Pay online" section via the client's Helcim payment link. Hidden when Helcim is off. */
export function Payments() {
  const url = paymentUrl();
  if (!url) return null;
  return (
    <Section id="payments" eyebrow="Payments" heading="Pay online" description="Pay an invoice or deposit securely. Card details are handled by Helcim and never touch this site.">
      <div className="text-center">
        <ButtonLink href={url} target="_blank" rel="noopener noreferrer" data-lead="payments_section" data-lead-type="payment">
          {siteConfig.integrations.helcim.label}
        </ButtonLink>
      </div>
    </Section>
  );
}
