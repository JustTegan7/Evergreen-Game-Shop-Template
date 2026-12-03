"use server";

import { revalidatePath } from "next/cache";
import { dbEnabled, query } from "../lib/db";
import { addInbox, addRsvp, enterDrop, eventBySlug, subscribe, type InboxKind } from "../lib/shop-data";
import { deliverLead, deliveryConfigured } from "../lib/leads";
import { sendDropEntryConfirmation, sendRsvpConfirmation } from "../lib/shop-email";
import { siteConfig } from "../lib/site-config";

export type FormState = {
  status: "idle" | "ok" | "error";
  message: string;
  fields?: Record<string, string>;
  /** What the visitor typed, so an error doesn't wipe the form. */
  values?: Record<string, string>;
};

const valuesOf = (f: FormData) =>
  Object.fromEntries([...f.entries()].filter(([k, v]) => typeof v === "string" && k !== "company_website" && !k.startsWith("$")).map(([k, v]) => [k, String(v).slice(0, 2000)]));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? "").trim().slice(0, max);
const contactFallback = () =>
  [siteConfig.phone && `call ${siteConfig.phone}`, siteConfig.email && `email ${siteConfig.email}`].filter(Boolean).join(" or ");

/** Name + email (+ phone) validation shared by every public form. */
function person(f: FormData): { name: string; email: string; phone: string } | FormState {
  const name = str(f, "name", 100);
  const email = str(f, "email", 200);
  const phone = str(f, "phone", 40);
  const fields: Record<string, string> = {};
  if (!name) fields.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) fields.email = "Please enter a valid email address.";
  if (phone && phone.replace(/\D/g, "").length < 7) fields.phone = "Please check your phone number.";
  if (Object.keys(fields).length) return { status: "error", message: "Please fix the highlighted fields.", fields, values: valuesOf(f) };
  return { name, email, phone };
}
const isState = (x: unknown): x is FormState => typeof x === "object" && x !== null && "status" in x;
const isBot = (f: FormData) => Boolean(str(f, "company_website"));

const notConfigured = (): FormState => ({
  status: "error",
  message: `Online sign-ups aren't switched on yet. Please ${contactFallback() || "contact the shop"}.`,
});

async function maybeSubscribe(f: FormData, email: string, source: string) {
  if (f.get("subscribe") === "on" && dbEnabled()) await subscribe(email, source).catch(() => {});
}

// ---------- RSVP ----------
export async function rsvpAction(_: FormState, f: FormData): Promise<FormState> {
  if (isBot(f)) return { status: "ok", message: "You're in!" };
  const p = person(f);
  if (isState(p)) return p;
  if (!dbEnabled()) return notConfigured();
  const ev = await eventBySlug(str(f, "slug", 120));
  if (!ev || ev.sample) return { status: "error", message: "This event isn't open for RSVPs." };
  const r = await addRsvp(ev.id, p.name, p.email);
  if (r === "ok") {
    await maybeSubscribe(f, p.email, "rsvp");
    await sendRsvpConfirmation(ev, p.name, p.email).catch((e) => console.error(e));
    revalidatePath("/", "layout");
    return { status: "ok", message: "You're in! Check your email for the details." };
  }
  const msg: Record<string, string> = {
    already: "You're already on the list for this one.",
    full: "Sorry, this event just filled up. Check the events page for the next one.",
    closed: "RSVPs are closed for this event.",
    not_found: "This event isn't open for RSVPs.",
  };
  return { status: r === "already" ? "ok" : "error", message: msg[r], values: valuesOf(f) };
}

// ---------- Fair drop entry ----------
export async function dropEntryAction(_: FormState, f: FormData): Promise<FormState> {
  if (isBot(f)) return { status: "ok", message: "You're entered." };
  const p = person(f);
  if (isState(p)) return p;
  if (!dbEnabled()) return notConfigured();
  const dropId = parseInt(str(f, "drop_id"), 10);
  const r = await enterDrop(dropId, p.name, p.email, p.phone);
  if (r === "ok") {
    const [d] = await query<{ title: string }>(`SELECT title FROM drops WHERE id = $1`, [dropId]);
    await maybeSubscribe(f, p.email, "drop");
    await sendDropEntryConfirmation(d?.title ?? "the drop", p.name, p.email).catch((e) => console.error(e));
    revalidatePath("/preorders");
    return { status: "ok", message: "You're entered! We'll email you if you're drawn." };
  }
  if (r === "already") return { status: "ok", message: "You're already entered in this drop. One entry per person." };
  return { status: "error", message: "Entries for this drop are closed." };
}

// ---------- Inbox forms (buylist, space, preorder, membership) ----------
const KIND_LABEL: Record<InboxKind, string> = {
  buylist: "Sell to us (buylist)",
  space: "Book the space",
  preorder: "Preorder request",
  membership: "Membership question",
  contact: "Contact",
};
const ALLOWED = new Set<InboxKind>(["buylist", "space", "preorder", "membership", "contact"]);

export async function inboxAction(_: FormState, f: FormData): Promise<FormState> {
  if (isBot(f)) return { status: "ok", message: "Thanks!" };
  const kind = str(f, "kind", 20) as InboxKind;
  if (!ALLOWED.has(kind)) return { status: "error", message: "Unknown form." };
  const p = person(f);
  if (isState(p)) return p;

  // Every other field becomes a labeled detail (label comes from the form).
  const details: Record<string, string> = {};
  for (const [k, v] of f.entries()) {
    if (!k.startsWith("d:") || typeof v !== "string" || !v.trim()) continue;
    details[k.slice(2, 60)] = v.trim().slice(0, 2000);
    if (Object.keys(details).length >= 15) break;
  }

  const savedToDb = dbEnabled() ? await addInbox(kind, p.name, p.email, p.phone, details).then(() => true, () => false) : false;
  let emailed = false;
  if (deliveryConfigured()) {
    emailed = await deliverLead({
      name: p.name,
      email: p.email,
      phone: p.phone,
      service: KIND_LABEL[kind],
      message: Object.entries(details).map(([k, v]) => `${k}: ${v}`).join("\n") || "(no details)",
      page: str(f, "page", 200),
    }).then(() => true, () => false);
  }
  if (!savedToDb && !emailed) return { ...notConfigured(), values: valuesOf(f) };
  await maybeSubscribe(f, p.email, kind);
  return { status: "ok", message: "Got it! We'll get back to you within a day." };
}

// ---------- Email list ----------
export async function subscribeAction(_: FormState, f: FormData): Promise<FormState> {
  if (isBot(f)) return { status: "ok", message: "You're on the list!" };
  const email = str(f, "email", 200);
  if (!EMAIL_RE.test(email)) return { status: "error", message: "Please enter a valid email address.", fields: { email: "Please enter a valid email address." } };
  if (!dbEnabled()) return notConfigured();
  await subscribe(email, str(f, "source", 40) || "footer");
  return { status: "ok", message: "You're on the list! Release and event alerts are on the way." };
}
