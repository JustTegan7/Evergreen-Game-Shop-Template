import { siteConfig } from "./site-config";

/** Booking link: Juniper when it's switched on, otherwise siteConfig.bookingUrl. */
export function bookingUrl() {
  const j = siteConfig.integrations.juniper;
  return j.enabled && j.bookingUrl ? j.bookingUrl : siteConfig.bookingUrl;
}

/** Show the booking page inside the site (Juniper embed). */
export function bookingEmbedUrl() {
  const j = siteConfig.integrations.juniper;
  return j.enabled && j.embed && j.bookingUrl ? j.bookingUrl : "";
}

/** Helcim payment link, or "" when payments are off. */
export function paymentUrl() {
  const h = siteConfig.integrations.helcim;
  return h.enabled && h.paymentUrl ? h.paymentUrl : "";
}

/** Grove lead forwarding is on and configured. Server-only (reads env). */
export function groveConfigured() {
  return siteConfig.integrations.grove.enabled && Boolean(process.env.GROVE_WEBHOOK_URL);
}
