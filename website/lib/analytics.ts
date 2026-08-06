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

export function trackLead(source: string) {
  trackEvent("generate_lead", { lead_source: source });
}
