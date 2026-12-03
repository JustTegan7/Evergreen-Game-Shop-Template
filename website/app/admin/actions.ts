"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin, signIn, signOut } from "../../lib/admin-auth";
import { query } from "../../lib/db";
import { drawDrop, slugify } from "../../lib/shop-data";
import { fromShopLocal } from "../../lib/time";
import { notifyDropWinners } from "../../lib/shop-email";

const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? "").trim().slice(0, max);
const int = (f: FormData, k: string) => {
  const n = parseInt(str(f, k), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
};

function refreshPublic() {
  revalidatePath("/", "layout");
}

export async function loginAction(form: FormData) {
  await new Promise((r) => setTimeout(r, 400)); // slow down guessing
  const ok = await signIn(str(form, "password", 200));
  redirect(ok ? "/admin" : "/admin?error=1");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin");
}

// ---------- Events ----------
async function uniqueSlug(table: "events" | "drops", base: string, exceptId?: number) {
  let slug = slugify(base);
  for (let i = 2; ; i++) {
    const rows = await query(`SELECT 1 FROM ${table} WHERE slug = $1 AND id <> $2`, [slug, exceptId ?? 0]);
    if (!rows.length) return slug;
    slug = `${slugify(base)}-${i}`;
  }
}

function eventFields(form: FormData) {
  const title = str(form, "title", 120);
  const start = str(form, "starts_at", 20);
  if (!title || !start) throw new Error("Title and start time are required");
  return {
    title,
    startsAt: fromShopLocal(start).toISOString(),
    game: str(form, "game", 40) || "other",
    duration: int(form, "duration_min") ?? 180,
    fee: str(form, "fee", 40) || "Free",
    capacity: int(form, "capacity"),
    format: str(form, "format", 200),
    prizes: str(form, "prizes", 300),
    beginner: form.get("beginner_friendly") === "on",
    recurrence: str(form, "recurrence_note", 120),
    description: str(form, "description", 4000),
  };
}

export async function saveEvent(form: FormData) {
  await requireAdmin();
  const id = int(form, "id");
  const e = eventFields(form);
  const repeatWeeks = Math.min(int(form, "repeat_weeks") ?? 1, 26);
  if (id) {
    await query(
      `UPDATE events SET title=$2, starts_at=$3, game=$4, duration_min=$5, fee=$6, capacity=$7, format=$8, prizes=$9,
       beginner_friendly=$10, recurrence_note=$11, description=$12 WHERE id=$1`,
      [id, e.title, e.startsAt, e.game, e.duration, e.fee, e.capacity, e.format, e.prizes, e.beginner, e.recurrence, e.description]
    );
  } else {
    // "Repeat weekly for N weeks" creates N separate events (each with its own RSVP list).
    const local = str(form, "starts_at", 20);
    for (let w = 0; w < repeatWeeks; w++) {
      const d = new Date(local.slice(0, 10) + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + 7 * w);
      const startsAt = fromShopLocal(`${d.toISOString().slice(0, 10)}T${local.slice(11, 16)}`).toISOString();
      const slug = await uniqueSlug("events", `${e.title} ${d.toISOString().slice(0, 10)}`);
      await query(
        `INSERT INTO events (slug, title, starts_at, game, duration_min, fee, capacity, format, prizes, beginner_friendly, recurrence_note, description)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [slug, e.title, startsAt, e.game, e.duration, e.fee, e.capacity, e.format, e.prizes, e.beginner, e.recurrence, e.description]
      );
    }
  }
  refreshPublic();
  redirect("/admin/events?saved=1");
}

export async function deleteEvent(form: FormData) {
  await requireAdmin();
  await query(`DELETE FROM events WHERE id = $1`, [int(form, "id")]);
  refreshPublic();
  redirect("/admin/events");
}

export async function toggleAttended(form: FormData) {
  await requireAdmin();
  await query(`UPDATE rsvps SET attended = NOT attended WHERE id = $1`, [int(form, "rsvp_id")]);
  revalidatePath(`/admin/events/${int(form, "event_id")}`);
}

export async function removeRsvp(form: FormData) {
  await requireAdmin();
  await query(`DELETE FROM rsvps WHERE id = $1`, [int(form, "rsvp_id")]);
  refreshPublic();
}

// ---------- Drops ----------
export async function saveDrop(form: FormData) {
  await requireAdmin();
  const title = str(form, "title", 120);
  const closes = str(form, "entry_closes_at", 20);
  if (!title || !closes) throw new Error("Title and entry deadline are required");
  await query(
    `INSERT INTO drops (slug, title, game, description, entry_closes_at, winners, per_customer_limit)
     VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [
      await uniqueSlug("drops", title),
      title,
      str(form, "game", 40) || "other",
      str(form, "description", 2000),
      fromShopLocal(closes).toISOString(),
      int(form, "winners") ?? 10,
      str(form, "per_customer_limit", 120),
    ]
  );
  refreshPublic();
  redirect("/admin/drops");
}

export async function drawDropAction(form: FormData) {
  await requireAdmin();
  const id = int(form, "id")!;
  const winners = await drawDrop(id);
  if (form.get("notify") === "on") await notifyDropWinners(id, winners);
  refreshPublic();
  redirect(`/admin/drops/${id}?drawn=${winners.length}`);
}

export async function closeDrop(form: FormData) {
  await requireAdmin();
  await query(`UPDATE drops SET status = 'closed' WHERE id = $1`, [int(form, "id")]);
  refreshPublic();
  redirect("/admin/drops");
}

// ---------- Inbox ----------
export async function setInboxStatus(form: FormData) {
  await requireAdmin();
  const status = str(form, "status", 20);
  if (!["new", "done"].includes(status)) return;
  await query(`UPDATE inbox SET status = $2 WHERE id = $1`, [int(form, "id"), status]);
  revalidatePath("/admin/inbox");
}

// ---------- Members ----------
export async function saveMember(form: FormData) {
  await requireAdmin();
  const email = str(form, "email", 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error("Valid email required");
  await query(
    `INSERT INTO members (email, name, tier) VALUES ($1, $2, $3)
     ON CONFLICT (LOWER(email)) DO UPDATE SET name = EXCLUDED.name, tier = EXCLUDED.tier, active = TRUE`,
    [email, str(form, "name", 120), str(form, "tier", 60)]
  );
  revalidatePath("/admin/members");
}

export async function toggleMember(form: FormData) {
  await requireAdmin();
  await query(`UPDATE members SET active = NOT active WHERE id = $1`, [int(form, "id")]);
  revalidatePath("/admin/members");
}
