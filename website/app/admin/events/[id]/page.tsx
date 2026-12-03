import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell, btnGhost } from "../../../../components/admin/ui";
import { EventForm } from "../../../../components/admin/EventForm";
import { query } from "../../../../lib/db";
import { eventBySlug } from "../../../../lib/shop-data";
import { deleteEvent, removeRsvp, toggleAttended } from "../../actions";

export default async function AdminEvent({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [row] = await query<{ slug: string }>(`SELECT slug FROM events WHERE id = $1`, [id]);
  if (!row) notFound();
  const event = (await eventBySlug(row.slug))!;
  const rsvps = await query<{ id: number; name: string; email: string; attended: boolean }>(
    `SELECT id, name, email, attended FROM rsvps WHERE event_id = $1 ORDER BY created_at`,
    [id]
  );
  const checkedIn = rsvps.filter((r) => r.attended).length;
  return (
    <AdminShell title={event.title}>
      <p className="mb-6 text-sm">
        <Link href={`/events/${event.slug}`} className="underline">View public page</Link>
      </p>
      <h2 className="mb-3 text-xl font-semibold">
        RSVPs ({rsvps.length}
        {event.capacity ? ` of ${event.capacity}` : ""}), {checkedIn} checked in
      </h2>
      <p className="mb-3 text-sm text-[var(--color-foreground)]/70">
        Check people in at the event. Regulars (for fair-drop priority) are counted from check-ins.
      </p>
      {rsvps.length === 0 ? (
        <p className="mb-8 text-[var(--color-foreground)]/70">No RSVPs yet.</p>
      ) : (
        <ul className="mb-10 divide-y divide-[var(--color-border)] rounded-[min(var(--radius),16px)] border border-[var(--color-border)]">
          {rsvps.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 px-4 py-2">
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <span className="font-medium">{r.name}</span>{" "}
                <span className="text-sm text-[var(--color-foreground)]/60">{r.email}</span>
              </span>
              <form action={toggleAttended}>
                <input type="hidden" name="rsvp_id" value={r.id} />
                <input type="hidden" name="event_id" value={id} />
                <button className={btnGhost} aria-pressed={r.attended}>
                  {r.attended ? "✓ Checked in" : "Check in"}
                </button>
              </form>
              <form action={removeRsvp}>
                <input type="hidden" name="rsvp_id" value={r.id} />
                <button className="press min-h-11 px-2 text-sm underline">Remove</button>
              </form>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mb-4 text-xl font-semibold">Edit event</h2>
      <EventForm event={event} />
      <details className="mt-10 border-t border-[var(--color-border)] pt-6">
        <summary className="min-h-11 cursor-pointer text-sm text-red-500 underline">Delete this event</summary>
        <form action={deleteEvent} className="mt-3 flex flex-wrap items-center gap-3">
          <input type="hidden" name="id" value={id} />
          <span className="text-sm">This also deletes its {rsvps.length} RSVPs and can&apos;t be undone.</span>
          <button className="press min-h-11 rounded-[var(--radius)] bg-red-600 px-4 text-sm font-semibold text-white">Yes, delete it</button>
        </form>
      </details>
    </AdminShell>
  );
}
