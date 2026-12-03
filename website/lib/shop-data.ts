import "server-only";
import { dbEnabled, query } from "./db";
import { shopConfig } from "./shop-config";
import { nextWeekday } from "./time";

export type ShopEvent = {
  id: number;
  slug: string;
  title: string;
  game: string;
  startsAt: Date;
  durationMin: number;
  fee: string;
  capacity: number | null;
  format: string;
  prizes: string;
  beginner: boolean;
  recurrenceNote: string;
  description: string;
  rsvpCount: number;
  sample: boolean;
};

type EventRow = {
  id: number;
  slug: string;
  title: string;
  game: string;
  starts_at: string | Date;
  duration_min: number;
  fee: string;
  capacity: number | null;
  format: string;
  prizes: string;
  beginner_friendly: boolean;
  recurrence_note: string;
  description: string;
  rsvp_count?: number | string;
};

const toEvent = (r: EventRow): ShopEvent => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  game: r.game,
  startsAt: new Date(r.starts_at),
  durationMin: r.duration_min,
  fee: r.fee,
  capacity: r.capacity,
  format: r.format,
  prizes: r.prizes,
  beginner: r.beginner_friendly,
  recurrenceNote: r.recurrence_note,
  description: r.description,
  rsvpCount: Number(r.rsvp_count ?? 0),
  sample: false,
});

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "item";

/** Sample events (next occurrence of each), shown until real events exist. */
export function sampleEvents(): ShopEvent[] {
  return shopConfig.sampleEvents
    .map((e, i) => ({
      id: -(i + 1),
      slug: `sample-${slugify(e.title)}`,
      title: e.title,
      game: e.game,
      startsAt: nextWeekday(e.weekday, e.time),
      durationMin: 180,
      fee: e.fee,
      capacity: e.capacity,
      format: e.format,
      prizes: "",
      beginner: e.beginner,
      recurrenceNote: "Every week",
      description: "",
      rsvpCount: 0,
      sample: true,
    }))
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
}

const EVENT_SELECT = `SELECT e.*, (SELECT COUNT(*) FROM rsvps r WHERE r.event_id = e.id) AS rsvp_count FROM events e`;

/** Upcoming events (started less than 3 hours ago counts as upcoming). Falls back to samples. */
export async function upcomingEvents(limit = 100): Promise<ShopEvent[]> {
  if (!dbEnabled()) return sampleEvents().slice(0, limit);
  try {
    const rows = await query<EventRow>(
      `${EVENT_SELECT} WHERE e.starts_at > NOW() - INTERVAL '3 hours' ORDER BY e.starts_at LIMIT $1`,
      [limit]
    );
    if (rows.length) return rows.map(toEvent);
    const [{ n }] = await query<{ n: string }>(`SELECT COUNT(*) AS n FROM events`);
    return Number(n) === 0 ? sampleEvents().slice(0, limit) : [];
  } catch (e) {
    console.error("[events] database error, showing samples", e);
    return sampleEvents().slice(0, limit);
  }
}

export async function eventBySlug(slug: string): Promise<ShopEvent | null> {
  if (slug.startsWith("sample-")) return sampleEvents().find((e) => e.slug === slug) ?? null;
  if (!dbEnabled()) return null;
  const rows = await query<EventRow>(`${EVENT_SELECT} WHERE e.slug = $1`, [slug]);
  return rows[0] ? toEvent(rows[0]) : null;
}

export type RsvpResult = "ok" | "full" | "already" | "closed" | "not_found";

/** RSVP without overbooking: the capacity check and insert are one statement. */
export async function addRsvp(eventId: number, name: string, email: string): Promise<RsvpResult> {
  const [ev] = await query<{ capacity: number | null; past: boolean }>(
    `SELECT capacity, starts_at < NOW() - INTERVAL '1 hour' AS past FROM events WHERE id = $1`,
    [eventId]
  );
  if (!ev) return "not_found";
  if (ev.past) return "closed";
  const inserted = await query(
    `INSERT INTO rsvps (event_id, name, email)
     SELECT $1, $2, $3
     WHERE (SELECT capacity FROM events WHERE id = $1) IS NULL
        OR (SELECT COUNT(*) FROM rsvps WHERE event_id = $1) < (SELECT capacity FROM events WHERE id = $1)
     ON CONFLICT DO NOTHING
     RETURNING id`,
    [eventId, name, email]
  );
  if (inserted.length) return "ok";
  const dup = await query(`SELECT 1 FROM rsvps WHERE event_id = $1 AND LOWER(email) = LOWER($2)`, [eventId, email]);
  return dup.length ? "already" : "full";
}

/** True once the event's end time has passed. */
export const hasEnded = (e: Pick<ShopEvent, "startsAt" | "durationMin">) =>
  e.startsAt.getTime() + e.durationMin * 60_000 < Date.now();

// ---------- Fair drops ----------
export type Drop = {
  id: number;
  slug: string;
  title: string;
  game: string;
  description: string;
  entryClosesAt: Date;
  winners: number;
  perCustomerLimit: string;
  status: string;
  entryCount: number;
};
type DropRow = {
  id: number;
  slug: string;
  title: string;
  game: string;
  description: string;
  entry_closes_at: string | Date;
  winners: number;
  per_customer_limit: string;
  status: string;
  entry_count?: string | number;
};
const toDrop = (r: DropRow): Drop => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  game: r.game,
  description: r.description,
  entryClosesAt: new Date(r.entry_closes_at),
  winners: r.winners,
  perCustomerLimit: r.per_customer_limit,
  status: r.status,
  entryCount: Number(r.entry_count ?? 0),
});
const DROP_SELECT = `SELECT d.*, (SELECT COUNT(*) FROM drop_entries x WHERE x.drop_id = d.id) AS entry_count FROM drops d`;

export async function openDrops(): Promise<Drop[]> {
  if (!dbEnabled()) return [];
  try {
    return (await query<DropRow>(`${DROP_SELECT} WHERE d.status = 'open' ORDER BY d.entry_closes_at`)).map(toDrop);
  } catch (e) {
    console.error("[drops] database error", e);
    return [];
  }
}

export async function allDrops(): Promise<Drop[]> {
  return (await query<DropRow>(`${DROP_SELECT} ORDER BY d.created_at DESC`)).map(toDrop);
}

export async function dropById(id: number): Promise<Drop | null> {
  const rows = await query<DropRow>(`${DROP_SELECT} WHERE d.id = $1`, [id]);
  return rows[0] ? toDrop(rows[0]) : null;
}

export type EntryResult = "ok" | "already" | "closed" | "not_found";

export async function enterDrop(dropId: number, name: string, email: string, phone: string): Promise<EntryResult> {
  const [d] = await query<{ open: boolean }>(
    `SELECT (status = 'open' AND entry_closes_at > NOW()) AS open FROM drops WHERE id = $1`,
    [dropId]
  );
  if (!d) return "not_found";
  if (!d.open) return "closed";
  const rows = await query(
    `INSERT INTO drop_entries (drop_id, name, email, phone) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING RETURNING id`,
    [dropId, name, email, phone]
  );
  return rows.length ? "ok" : "already";
}

/**
 * Draw winners: members first (priority 2), then regulars with enough
 * checked-in events in the window (1), then everyone else (0). Random
 * order within each group. Returns the winners.
 */
export async function drawDrop(dropId: number) {
  const { regularMinEvents, regularWindowDays } = shopConfig.drops;
  await query(
    `UPDATE drop_entries de SET priority = CASE
       WHEN EXISTS (SELECT 1 FROM members m WHERE LOWER(m.email) = LOWER(de.email) AND m.active) THEN 2
       WHEN (SELECT COUNT(*) FROM rsvps r JOIN events ev ON ev.id = r.event_id
             WHERE LOWER(r.email) = LOWER(de.email) AND r.attended
               AND ev.starts_at > NOW() - ($2 || ' days')::INTERVAL) >= $3 THEN 1
       ELSE 0 END,
       winner = FALSE
     WHERE de.drop_id = $1`,
    [dropId, String(regularWindowDays), regularMinEvents]
  );
  const winners = await query<{ id: number; name: string; email: string; priority: number }>(
    `UPDATE drop_entries SET winner = TRUE
     WHERE id IN (
       SELECT id FROM drop_entries WHERE drop_id = $1
       ORDER BY priority DESC, RANDOM()
       LIMIT (SELECT winners FROM drops WHERE id = $1)
     )
     RETURNING id, name, email, priority`,
    [dropId]
  );
  await query(`UPDATE drops SET status = 'drawn' WHERE id = $1`, [dropId]);
  return winners;
}

// ---------- Inbox, subscribers, members ----------
export type InboxKind = "buylist" | "space" | "preorder" | "membership" | "contact";

export async function addInbox(kind: InboxKind, name: string, email: string, phone: string, details: Record<string, string>) {
  await query(`INSERT INTO inbox (kind, name, email, phone, details) VALUES ($1, $2, $3, $4, $5)`, [
    kind,
    name,
    email,
    phone,
    JSON.stringify(details),
  ]);
}

export async function subscribe(email: string, source: string) {
  await query(
    `INSERT INTO subscribers (email, source) VALUES ($1, $2)
     ON CONFLICT (LOWER(email)) DO UPDATE SET unsubscribed = FALSE`,
    [email, source]
  );
}

export async function unsubscribe(email: string) {
  await query(`UPDATE subscribers SET unsubscribed = TRUE WHERE LOWER(email) = LOWER($1)`, [email]);
}
