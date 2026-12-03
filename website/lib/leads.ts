import "server-only";
import { siteConfig } from "./site-config";

/**
 * Lead delivery for the contact form. Server-only: API keys never reach
 * the browser. Configure in Vercel → Settings → Environment Variables:
 *
 *   RESEND_API_KEY      Email delivery via resend.com (free tier is plenty)
 *   CONTACT_TO_EMAIL    Where leads go (defaults to siteConfig.email)
 *   CONTACT_FROM_EMAIL  Sender, on a domain verified in Resend
 *                       (e.g. "Website <leads@clientdomain.com>")
 *   CONTACT_WEBHOOK_URL Optional: also POST each lead as JSON (Grove, Zapier...)
 *
 * With nothing configured, the form tells visitors to call or email instead,
 * so a lead is never silently dropped.
 */

export type Lead = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  page: string;
};

const LIMITS = { name: 100, email: 200, phone: 40, service: 120, message: 5000, page: 300 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns a cleaned lead, or a map of field -> error message. */
export function validateLead(raw: unknown): { lead: Lead } | { errors: Record<string, string> } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const get = (k: keyof typeof LIMITS) => (typeof r[k] === "string" ? (r[k] as string).trim().slice(0, LIMITS[k]) : "");
  const lead: Lead = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    service: get("service"),
    message: get("message"),
    page: get("page"),
  };
  const errors: Record<string, string> = {};
  if (!lead.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(lead.email)) errors.email = "Please enter a valid email address.";
  if (lead.phone && lead.phone.replace(/\D/g, "").length < 7) errors.phone = "Please check your phone number.";
  if (!lead.message) errors.message = "Please add a short message.";
  return Object.keys(errors).length ? { errors } : { lead };
}

export function deliveryConfigured() {
  return Boolean((process.env.RESEND_API_KEY && toEmail()) || process.env.CONTACT_WEBHOOK_URL);
}

function toEmail() {
  return process.env.CONTACT_TO_EMAIL || siteConfig.email;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Sends the lead everywhere configured. Throws only if every channel fails. */
export async function deliverLead(lead: Lead) {
  const jobs: Promise<void>[] = [];

  if (process.env.RESEND_API_KEY && toEmail()) {
    const rows: [string, string][] = [
      ["Name", lead.name],
      ["Email", lead.email],
      ["Phone", lead.phone || "(not given)"],
      ["Interested in", lead.service || "(not given)"],
      ["Page", lead.page || "/"],
    ];
    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${lead.message}`;
    const html =
      `<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>` +
      `<p style="white-space:pre-wrap">${esc(lead.message)}</p>`;
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Website <onboarding@resend.dev>",
          to: [toEmail()],
          reply_to: lead.email,
          subject: `New website lead: ${lead.name}${lead.service ? ` (${lead.service})` : ""}`,
          text,
          html,
        }),
      }).then(async (res) => {
        if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
      })
    );
  }

  if (process.env.CONTACT_WEBHOOK_URL) {
    jobs.push(
      fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "website_contact_form",
          site: siteConfig.clientSlug,
          submittedAt: new Date().toISOString(),
          ...lead,
        }),
      }).then((res) => {
        if (!res.ok) throw new Error(`Webhook ${res.status}`);
      })
    );
  }

  const results = await Promise.allSettled(jobs);
  const failed = results.filter((r) => r.status === "rejected") as PromiseRejectedResult[];
  failed.forEach((f) => console.error("[contact] delivery failed:", f.reason));
  if (jobs.length === 0 || failed.length === jobs.length) throw new Error("Lead delivery failed");
}
