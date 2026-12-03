import Link from "next/link";
import { AdminShell } from "../../../components/admin/ui";
import { EventForm } from "../../../components/admin/EventForm";
import { query } from "../../../lib/db";
import { formatFull } from "../../../lib/time";
import { gameInfo } from "../../../lib/shop-config";

export default async function AdminEvents({ searchParams }: { searchParams: Promise<{ saved?: string; past?: string }> }) {
  const sp = await searchParams;
  const past = sp.past === "1";
  const rows = await query<{ id: number; title: string; game: string; starts_at: string; capacity: number | null; n: string }>(
    `SELECT e.id, e.title, e.game, e.starts_at, e.capacity, (SELECT COUNT(*) FROM rsvps r WHERE r.event_id = e.id) AS n
     FROM events e WHERE ${past ? "e.starts_at < NOW()" : "e.starts_at >= NOW() - INTERVAL '3 hours'"}
     ORDER BY e.starts_at ${past ? "DESC" : "ASC"} LIMIT 200`
  );
  return (
    <AdminShell title="Events">
      {sp.saved && <p role="status" className="mb-4 rounded-md bg-[var(--color-accent)]/15 px-3 py-2 text-sm">Saved.</p>}
      <div className="mb-3 flex gap-4 text-sm">
        <Link href="/admin/events" className={past ? "underline" : "font-semibold"}>Upcoming</Link>
        <Link href="/admin/events?past=1" className={past ? "font-semibold" : "underline"}>Past</Link>
      </div>
      {rows.length === 0 ? (
        <p className="text-[var(--color-foreground)]/70">No {past ? "past" : "upcoming"} events yet.</p>
      ) : (
        <ul className="divide-y divide-[var(--color-border)] rounded-[min(var(--radius),16px)] border border-[var(--color-border)]">
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/admin/events/${r.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 hover:bg-[var(--color-foreground)]/5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: gameInfo(r.game).color }} aria-hidden="true" />
                <span className="min-w-0 flex-1 font-medium [overflow-wrap:anywhere]">{r.title}</span>
                <span className="text-sm text-[var(--color-foreground)]/70">{formatFull(new Date(r.starts_at))}</span>
                <span className="text-sm tabular-nums">
                  {r.n}
                  {r.capacity ? ` / ${r.capacity}` : ""} RSVPs
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-10 mb-4 text-xl font-semibold">Add an event</h2>
      <EventForm />
    </AdminShell>
  );
}
