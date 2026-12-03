import Link from "next/link";
import { AdminShell, Stat } from "../../components/admin/ui";
import { query } from "../../lib/db";

export default async function AdminHome() {
  const [s] = await query<Record<string, string>>(`SELECT
    (SELECT COUNT(*) FROM events WHERE starts_at > NOW()) AS upcoming,
    (SELECT COUNT(*) FROM rsvps r JOIN events e ON e.id = r.event_id WHERE e.starts_at BETWEEN NOW() AND NOW() + INTERVAL '7 days') AS rsvps_week,
    (SELECT COUNT(*) FROM rsvps r JOIN events e ON e.id = r.event_id WHERE r.attended AND e.starts_at > NOW() - INTERVAL '30 days') AS attended_30,
    (SELECT COUNT(*) FROM inbox WHERE status = 'new') AS inbox_new,
    (SELECT COUNT(*) FROM inbox WHERE kind = 'buylist' AND created_at > NOW() - INTERVAL '30 days') AS buylist_30,
    (SELECT COUNT(*) FROM inbox WHERE kind = 'space' AND created_at > NOW() - INTERVAL '30 days') AS space_30,
    (SELECT COUNT(*) FROM subscribers WHERE NOT unsubscribed) AS subscribers,
    (SELECT COUNT(*) FROM subscribers WHERE created_at > NOW() - INTERVAL '30 days') AS subscribers_30,
    (SELECT COUNT(*) FROM members WHERE active) AS members,
    (SELECT COUNT(*) FROM drops WHERE status = 'open') AS drops_open`);

  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label="RSVPs, next 7 days" value={s.rsvps_week} note={`${s.upcoming} upcoming events`} />
        <Stat label="Checked in, last 30 days" value={s.attended_30} note="Check people in from each event's page" />
        <Stat label="New in inbox" value={<Link href="/admin/inbox" className="underline">{s.inbox_new}</Link>} />
        <Stat label="Buylist requests, 30 days" value={s.buylist_30} />
        <Stat label="Space bookings asked, 30 days" value={s.space_30} />
        <Stat label="Email list" value={s.subscribers} note={`+${s.subscribers_30} in the last 30 days`} />
        <Stat label="Active members" value={s.members} />
        <Stat label="Open fair drops" value={s.drops_open} />
      </div>
      <p className="mt-6 text-sm">
        <a href="/api/admin/subscribers" className="underline">Download the email list (CSV)</a>
      </p>
    </AdminShell>
  );
}
