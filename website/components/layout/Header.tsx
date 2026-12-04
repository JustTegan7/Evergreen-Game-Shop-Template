import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { siteConfig } from "../../lib/site-config";
import { CallLink } from "../CallLink";
import { MobileMenu } from "./MobileMenu";
import { telHref } from "../../lib/format";
import { brand } from "../../lib/brand";
import { mainNav, moreNav } from "../../lib/nav";

// Server component; only the phone menu (MobileMenu, a Mantine Drawer) is client-side.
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

        <nav className="hidden gap-6 lg:flex" aria-label="Primary">
          {mainNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-foreground)]/80 transition-colors hover:text-[var(--color-foreground)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <CallLink
            source="header_call"
            className="press inline-flex min-h-11 items-center rounded-[var(--radius)] bg-[var(--color-accent)] px-4 text-sm font-semibold whitespace-nowrap text-[var(--color-accent-foreground)]"
          >
            <span className="xl:hidden">Call</span>
            <span className="hidden xl:inline">Call {siteConfig.phone}</span>
          </CallLink>

          <MobileMenu links={[...mainNav, ...moreNav]} phone={siteConfig.phone} phoneHref={siteConfig.phone ? telHref(siteConfig.phone) : undefined} />
        </div>
      </Container>
    </header>
  );
}
