import "server-only";
import { siteConfig } from "./site-config";
import { query } from "./db";
import { emailToken } from "./admin-auth";
import { formatFull } from "./time";
import type { ShopEvent } from "./shop-data";

/**
 * Customer emails via Resend (RESEND_API_KEY + CONTACT_FROM_EMAIL on a
 * verified domain). Every function is a no-op when Resend isn't set up,
 * so nothing breaks; the action just doesn't send an email.
 */
const enabled = () => Boolean(process.env.RESEND_API_KEY);
const from = () => process.env.CONTACT_FROM_EMAIL || `${siteConfig.businessName} <onboarding@resend.dev>`;
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Mail = { to: string; subject: string; text: string; html?: string; headers?: Record<string, string> };

async function send(mails: Mail[]) {
  if (!enabled() || !mails.length) return;
  // Resend batch endpoint: up to 100 emails per request.
  for (let i = 0; i < mails.length; i += 100) {
    const batch = mails.slice(i, i + 100).map((m) => ({
      from: from(),
      to: [m.to],
      subject: m.subject,
      text: m.text,
      html: m.html ?? `<p style="white-space:pre-wrap">${esc(m.text)}</p>`,
      ...(m.headers ? { headers: m.headers } : {}),
    }));
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(batch),
    });
    if (!res.ok) console.error("[email] Resend batch failed", res.status, await res.text());
  }
}

export async function sendRsvpConfirmation(ev: ShopEvent, name: string, email: string) {
  await send([
    {
      to: email,
      subject: `You're in: ${ev.title}`,
      text:
        `Hi ${name},\n\nYou're on the list for ${ev.title} on ${formatFull(ev.startsAt)}.\n` +
        `Entry: ${ev.fee}.\n\nEvent details and calendar link: ${siteConfig.url}/events/${ev.slug}\n\n` +
        `Can't make it? Just reply to this email so we can give your seat to someone else.\n\n${siteConfig.businessName}`,
    },
  ]);
}

export async function sendDropEntryConfirmation(title: string, name: string, email: string) {
  await send([
    {
      to: email,
      subject: `You're entered: ${title}`,
      text: `Hi ${name},\n\nYou're entered in the ${title} drawing. We'll email you if you win.\n\n${siteConfig.businessName}`,
    },
  ]);
}

export async function notifyDropWinners(dropId: number, winners: { name: string; email: string }[]) {
  const [d] = await query<{ title: string; per_customer_limit: string }>(`SELECT title, per_customer_limit FROM drops WHERE id = $1`, [dropId]);
  if (!d) return;
  await send(
    winners.map((w) => ({
      to: w.email,
      subject: `You won: ${d.title}`,
      text:
        `Hi ${w.name},\n\nGood news, you were drawn for ${d.title}!` +
        (d.per_customer_limit ? ` Limit: ${d.per_customer_limit}.` : "") +
        `\n\nCome by within 48 hours to pick up and pay. Bring this email.\n\n${siteConfig.businessName}` +
        (siteConfig.phone ? `\n${siteConfig.phone}` : ""),
    }))
  );
}

const unsubUrl = (email: string) =>
  `${siteConfig.url}/api/unsubscribe?e=${encodeURIComponent(email)}&t=${emailToken(email)}`;

/** "This week at the shop" email to every subscriber. Returns how many were sent. */
export async function sendWeeklyEmail(events: ShopEvent[]) {
  const real = events.filter((e) => !e.sample);
  if (!enabled() || !real.length) return 0;
  const subs = await query<{ email: string }>(`SELECT email FROM subscribers WHERE NOT unsubscribed`);
  const list = real
    .map((e) => {
      const seats = e.capacity ? ` (${Math.max(e.capacity - e.rsvpCount, 0)} seats left)` : "";
      return `• ${formatFull(e.startsAt)}: ${e.title}, ${e.fee}${seats}\n  ${siteConfig.url}/events/${e.slug}`;
    })
    .join("\n");
  await send(
    subs.map((s) => ({
      to: s.email,
      subject: `This week at ${siteConfig.businessName}`,
      text: `Here's what's happening this week:\n\n${list}\n\nSee you at the table!\n${siteConfig.businessName}\n\nUnsubscribe: ${unsubUrl(s.email)}`,
      headers: { "List-Unsubscribe": `<${unsubUrl(s.email)}>` },
    }))
  );
  return subs.length;
}
