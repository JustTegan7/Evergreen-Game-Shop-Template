import { Container } from "./Container";
import { siteConfig } from "../../lib/site-config";

export function Footer() {
  const socialLinks = Object.entries(siteConfig.social).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)]">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-semibold text-[var(--color-foreground)]">{siteConfig.businessName}</p>
          {siteConfig.serviceArea.length > 0 && (
            <p className="mt-1 text-sm text-[var(--color-foreground)]/70">
              Serving {siteConfig.serviceArea.join(", ")}
            </p>
          )}
          <div className="mt-2 flex flex-col gap-1 text-sm text-[var(--color-foreground)]/70">
            {siteConfig.phone && <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>}
            {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          </div>
        </div>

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

      <Container className="border-t border-[var(--color-border)] py-4 text-xs text-[var(--color-foreground)]/60">
        © {year} {siteConfig.businessName}. All rights reserved. ·{" "}
        <a href="/privacy" className="underline">
          Privacy
        </a>{" "}
        ·{" "}
        <a href="/terms" className="underline">
          Terms
        </a>
      </Container>
    </footer>
  );
}
