import Link from "next/link";
import { AdminShell, btnGhost } from "../../../components/admin/ui";
import { query } from "../../../lib/db";
import { formatFull } from "../../../lib/time";
import { setInboxStatus } from "../actions";

const kinds: Record<string, string> = {
  buylist: "Sell to us",
  space: "Book the space",
  preorder: "Preorder",
  membership: "Membership",
  contact: "Contact",
};

export default async function AdminInbox({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const all = (await searchParams).all === "1";
  const rows = await query<{ id: number; kind: string; name: string; email: string; phone: string; details: Record<string, string>; status: string; created_at: string }>(
    `SELECT * FROM inbox ${all ? "" : "WHERE status = 'new'"} ORDER BY created_at DESC LIMIT 200`
  );
  return (
    <AdminShell title="Inbox">
      <div className="mb-4 flex gap-4 text-sm">
        <Link href="/admin/inbox" className={all ? "underline" : "font-semibold"}>New</Link>
        <Link href="/admin/inbox?all=1" className={all ? "font-semibold" : "underline"}>Everything</Link>
      </div>
      {rows.length === 0 && <p className="text-[var(--color-foreground)]/70">Nothing here. Nice.</p>}
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded-[min(var(--radius),16px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="rounded bg-[var(--color-accent)]/20 px-2 py-0.5 text-xs font-semibold">{kinds[r.kind] ?? r.kind}</span>
              <span className="font-semibold">{r.name}</span>
              <a href={`mailto:${r.email}`} className="text-sm underline [overflow-wrap:anywhere]">{r.email}</a>
              {r.phone && <a href={`tel:${r.phone}`} className="text-sm underline">{r.phone}</a>}
              <span className="ml-auto text-xs text-[var(--color-foreground)]/60">{formatFull(new Date(r.created_at))}</span>
            </div>
            <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[10rem_1fr]">
              {Object.entries(r.details).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-[var(--color-foreground)]/60">{k}</dt>
                  <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
            <form action={setInboxStatus} className="mt-3">
              <input type="hidden" name="id" value={r.id} />
              <input type="hidden" name="status" value={r.status === "new" ? "done" : "new"} />
              <button className={btnGhost}>{r.status === "new" ? "Mark done" : "Mark as new"}</button>
            </form>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
