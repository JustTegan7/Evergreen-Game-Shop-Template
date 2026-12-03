import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { siteConfig } from "../../lib/site-config";
import { CallLink } from "../CallLink";
import { brand } from "../../lib/brand";
import { content } from "../../lib/content";
import type { SectionKey } from "../../lib/presets/types";

// Nav is built from the homepage sections actually on the page.
const navLabels: Partial<Record<SectionKey, string>> = {
  services: "Services",
  gallery: "Gallery",
  reviews: "Reviews",
  faq: "FAQ",
  about: "About",
  contact: "Contact",
};
// Up to 4 links plus Contact, which always stays in the menu.
const navLinks = [
  ...content.sections.filter((k) => navLabels[k] && k !== "contact").slice(0, 4),
  ...content.sections.filter((k) => k === "contact"),
].map((k) => ({ href: `#${k}`, label: navLabels[k]! }));

// Server component on purpose: no React state, so it ships zero JS.
// The mobile menu is a native <details>; the click script in app/layout.tsx
// closes it when a link is tapped.
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="min-w-0 truncate font-semibold tracking-tight text-[var(--color-foreground)]">
          {brand.logo.src ? (
            <Image
              src={brand.logo.src}
              alt={brand.logo.alt || siteConfig.businessName}
              width={brand.logo.width}
              height={brand.logo.height}
              priority
              className="h-9 w-auto"
            />
          ) : (
            siteConfig.businessName
          )}
        </Link>

        <nav className="hidden gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-foreground)]/80 transition-colors hover:text-[var(--color-foreground)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <CallLink
            source="header_call"
            className="press inline-flex min-h-11 items-center rounded-[var(--radius)] bg-[var(--color-accent)] px-4 text-sm font-semibold whitespace-nowrap text-[var(--color-accent-foreground)]"
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">Call {siteConfig.phone}</span>
          </CallLink>

          <details data-menu className="group md:hidden">
            <summary
              className="press flex h-11 w-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <span aria-hidden="true">
                <span className="block h-0.5 w-6 bg-[var(--color-foreground)] transition-transform duration-200 ease-[var(--ease-out)] group-open:translate-y-2 group-open:rotate-45" />
                <span className="mt-1.5 block h-0.5 w-6 bg-[var(--color-foreground)] transition-opacity duration-200 group-open:opacity-0" />
                <span className="mt-1.5 block h-0.5 w-6 bg-[var(--color-foreground)] transition-transform duration-200 ease-[var(--ease-out)] group-open:-translate-y-2 group-open:-rotate-45" />
              </span>
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute inset-x-0 top-16 border-b border-t border-[var(--color-border)] bg-[var(--color-background)]"
            >
              <Container className="flex flex-col py-2">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="py-3 text-base">
                    {link.label}
                  </a>
                ))}
              </Container>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
