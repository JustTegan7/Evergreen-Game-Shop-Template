import { Container } from "./Container";
import { siteConfig } from "../../lib/site-config";
import { formatTime } from "../../lib/format";
import { CallLink } from "../CallLink";
import { EvergreenCredit } from "../EvergreenCredit";
import { paymentUrl } from "../../lib/integrations";

export function Footer() {
  const socialLinks = Object.entries(siteConfig.social).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)]">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-semibold [overflow-wrap:anywhere] text-[var(--color-foreground)]">{siteConfig.businessName}</p>
          {siteConfig.serviceArea.length > 0 && (
            <p className="mt-1 text-sm text-[var(--color-foreground)]/70">
              Serving {siteConfig.serviceArea.join(", ")}
            </p>
          )}
          <div className="mt-2 flex flex-col gap-1 text-sm [overflow-wrap:anywhere] text-[var(--color-foreground)]/70">
            <CallLink source="footer_call" />
            {paymentUrl() && (
              <a href={paymentUrl()} target="_blank" rel="noopener noreferrer" data-lead="footer_pay" data-lead-type="payment" className="underline">
                {siteConfig.integrations.helcim.label}
              </a>
            )}
            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} data-lead="footer_email" data-lead-type="email">
                {siteConfig.email}
              </a>
            )}
          </div>
        </div>

        {(siteConfig.hours.length > 0 || siteConfig.hoursNote) && (
          <div className="text-sm">
            <p className="font-semibold text-[var(--color-foreground)]">Hours</p>
            <dl className="mt-1 grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-[var(--color-foreground)]/70">
              {siteConfig.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt>{h.label}</dt>
                  <dd className="whitespace-nowrap">
                    {formatTime(h.opens)} to {formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
            {siteConfig.hoursNote && <p className="mt-1 text-[var(--color-foreground)]/70">{siteConfig.hoursNote}</p>}
          </div>
        )}

        {socialLinks.length > 0 && (
          <nav aria-label="Social" className="flex gap-4 text-sm">
            {socialLinks.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="capitalize">
                {name}
              </a>
            ))}
          </nav>
        )}
      </Container>

      <Container className="flex flex-col gap-3 border-t border-[var(--color-border)] py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--color-foreground)]/60">
          © {year} {siteConfig.businessName}. All rights reserved. ·{" "}
          <a href="/privacy" className="underline">
            Privacy
          </a>{" "}
          ·{" "}
          <a href="/terms" className="underline">
            Terms
          </a>
        </p>
        <EvergreenCredit className="text-[var(--color-foreground)]" />
      </Container>
    </footer>
  );
}
