import { AdminShell, Field, btn, btnGhost, input } from "../../../components/admin/ui";
import { query } from "../../../lib/db";
import { shopConfig } from "../../../lib/shop-config";
import { saveMember, toggleMember } from "../actions";

export default async function AdminMembers() {
  const rows = await query<{ id: number; email: string; name: string; tier: string; active: boolean }>(
    `SELECT id, email, name, tier, active FROM members ORDER BY active DESC, created_at DESC`
  );
  return (
    <AdminShell title="Members">
      <p className="mb-6 max-w-2xl text-sm text-[var(--color-foreground)]/75">
        When someone signs up through a membership payment link, add them here. Active members get top priority in fair drops.
        If they cancel, mark them inactive.
      </p>
      <form action={saveMember} className="mb-8 grid gap-4 sm:grid-cols-4 sm:items-end">
        <Field label="Email"><input name="email" type="email" required className={input} /></Field>
        <Field label="Name"><input name="name" className={input} /></Field>
        <Field label="Tier">
          <select name="tier" className={input}>
            {shopConfig.membership.tiers.map((t) => (
              <option key={t.name}>{t.name}</option>
            ))}
          </select>
        </Field>
        <button className={btn}>Add member</button>
      </form>
      <ul className="divide-y divide-[var(--color-border)] rounded-[min(var(--radius),16px)] border border-[var(--color-border)]">
        {rows.length === 0 && <li className="px-4 py-3 text-[var(--color-foreground)]/70">No members yet.</li>}
        {rows.map((m) => (
          <li key={m.id} className={`flex flex-wrap items-center gap-3 px-4 py-2 ${m.active ? "" : "opacity-60"}`}>
            <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
              <span className="font-medium">{m.name || m.email}</span>{" "}
              <span className="text-sm text-[var(--color-foreground)]/60">{m.email} · {m.tier}</span>
            </span>
            <form action={toggleMember}>
              <input type="hidden" name="id" value={m.id} />
              <button className={btnGhost}>{m.active ? "Mark inactive" : "Reactivate"}</button>
            </form>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
