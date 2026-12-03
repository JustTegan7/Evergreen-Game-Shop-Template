"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { siteConfig } from "../../lib/site-config";
import { CallLink } from "../CallLink";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-[var(--color-foreground)]">
          {siteConfig.businessName}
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

        <div className="flex items-center gap-4">
        <CallLink
          source="header_call"
          className="rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-accent-foreground)]"
        >
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">Call {siteConfig.phone}</span>
        </CallLink>
        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-[var(--color-foreground)]" />
          <span className="mt-1.5 block h-0.5 w-6 bg-[var(--color-foreground)]" />
          <span className="mt-1.5 block h-0.5 w-6 bg-[var(--color-foreground)]" />
        </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-[var(--color-border)] md:hidden">
          <Container className="flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
