import Link from "next/link";
import { AdminShell, Field, btn, input } from "../../../components/admin/ui";
import { allDrops } from "../../../lib/shop-data";
import { shopConfig } from "../../../lib/shop-config";
import { formatFull } from "../../../lib/time";
import { saveDrop } from "../actions";

export default async function AdminDrops() {
  const drops = await allDrops();
  return (
    <AdminShell title="Fair drops">
      <p className="mb-6 max-w-2xl text-sm text-[var(--color-foreground)]/75">
        For hot releases: customers enter online, you draw winners. Members are drawn first, then regulars (
        {shopConfig.drops.regularMinEvents}+ checked-in events in {shopConfig.drops.regularWindowDays} days), then everyone else.
      </p>
      {drops.length > 0 && (
        <ul className="mb-10 divide-y divide-[var(--color-border)] rounded-[min(var(--radius),16px)] border border-[var(--color-border)]">
          {drops.map((d) => (
            <li key={d.id}>
              <Link href={`/admin/drops/${d.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 hover:bg-[var(--color-foreground)]/5">
                <span className="min-w-0 flex-1 font-medium [overflow-wrap:anywhere]">{d.title}</span>
                <span className="text-sm text-[var(--color-foreground)]/70">closes {formatFull(d.entryClosesAt)}</span>
                <span className="text-sm tabular-nums">{d.entryCount} entries</span>
                <span className="rounded bg-[var(--color-foreground)]/10 px-2 py-0.5 text-xs uppercase">{d.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mb-4 text-xl font-semibold">New drop</h2>
      <form action={saveDrop} className="grid gap-4 sm:grid-cols-2">
        <Field label="Title">
          <input name="title" required className={input} placeholder="Prismatic Evolutions ETB drop" />
        </Field>
        <Field label="Game">
          <select name="game" defaultValue="pokemon" className={input}>
            {shopConfig.games.map((g) => (
              <option key={g.key} value={g.key}>{g.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Entries close" hint={`Shop time (${shopConfig.timezone})`}>
          <input name="entry_closes_at" type="datetime-local" required className={input} />
        </Field>
        <Field label="Number of winners">
          <input name="winners" type="number" min={1} defaultValue={10} className={input} />
        </Field>
        <Field label="Limit per customer">
          <input name="per_customer_limit" className={input} placeholder="1 ETB" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Details">
            <textarea name="description" rows={3} className={input} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <button className={btn}>Open drop</button>
        </div>
      </form>
    </AdminShell>
  );
}
