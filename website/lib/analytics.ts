"use client";

import { siteConfig } from "./site-config";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires a GA4 event. Both lead paths on a client site (contact form submit,
 * booking/CTA click) should call this with the same event name so conversion
 * tracking is consistent across every Evergreen build — mirrors the
 * `generate_lead` pattern already standardized on evergreendigitalco.com.
 */
export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
) {
  if (!siteConfig.gaMeasurementId) return; // GA not configured for this site yet
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", eventName, params);
}

/**
 * Every lead on every Evergreen site is ONE event, `generate_lead`, with:
 *   lead_type   what kind: call | form | booking | email | directions | payment
 *   lead_source which button/link (e.g. header_call, contact_form)
 *   site_id     siteConfig.clientSlug
 * Same names everywhere = the monthly report reads the same on every site.
 * See docs/MONTHLY-REPORT.md. Links use data-lead / data-lead-type instead
 * (handled by the click script in app/layout.tsx).
 */
export type LeadType =
  | "call"
  | "form"
  | "booking"
  | "email"
  | "directions"
  | "payment"
  // Game shop template
  | "rsvp"
  | "drop_entry"
  | "buylist"
  | "space"
  | "preorder"
  | "membership"
  | "signup"
  | "store";

export function trackLead(source: string, type: LeadType) {
  trackEvent("generate_lead", { lead_source: source, lead_type: type, site_id: siteConfig.clientSlug });
}
