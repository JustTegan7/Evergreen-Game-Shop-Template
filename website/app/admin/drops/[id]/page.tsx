import { notFound } from "next/navigation";
import { AdminShell, btn, btnGhost } from "../../../../components/admin/ui";
import { query } from "../../../../lib/db";
import { dropById } from "../../../../lib/shop-data";
import { formatFull } from "../../../../lib/time";
import { closeDrop, drawDropAction } from "../../actions";

const tier = ["Everyone", "Regular", "Member"];

export default async function AdminDrop({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ drawn?: string }>;
}) {
  const id = Number((await params).id);
  const sp = await searchParams;
  const drop = Number.isInteger(id) ? await dropById(id) : null;
  if (!drop) notFound();
  const entries = await query<{ id: number; name: string; email: string; phone: string; priority: number; winner: boolean }>(
    `SELECT id, name, email, phone, priority, winner FROM drop_entries WHERE drop_id = $1 ORDER BY winner DESC, priority DESC, created_at`,
    [id]
  );
  return (
    <AdminShell title={drop.title}>
      {sp.drawn && (
        <p role="status" className="mb-4 rounded-md bg-[var(--color-accent)]/15 px-3 py-2 text-sm">
          Drew {sp.drawn} winner(s).
        </p>
      )}
      <p className="mb-6 text-sm text-[var(--color-foreground)]/75">
        {drop.entryCount} entries · {drop.winners} winners · entries close {formatFull(drop.entryClosesAt)} · status: {drop.status}
      </p>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <form action={drawDropAction} className="flex flex-wrap items-center gap-3">
          <input type="hidden" name="id" value={id} />
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" name="notify" defaultChecked className="h-5 w-5" /> Email the winners
          </label>
          <button className={btn}>{drop.status === "drawn" ? "Redraw winners" : "Draw winners"}</button>
        </form>
        {drop.status === "open" && (
          <form action={closeDrop}>
            <input type="hidden" name="id" value={id} />
            <button className={btnGhost}>Close without drawing</button>
          </form>
        )}
      </div>
      {entries.length === 0 ? (
        <p className="text-[var(--color-foreground)]/70">No entries yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Phone</th>
                <th className="py-2 pr-4">Group</th>
                <th className="py-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id} className="border-b border-[var(--color-border)]">
                  <td className="py-2 pr-4 font-medium">{e.name}</td>
                  <td className="py-2 pr-4 [overflow-wrap:anywhere]">{e.email}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">{e.phone}</td>
                  <td className="py-2 pr-4">{drop.status === "open" ? "Set at draw" : tier[e.priority]}</td>
                  <td className="py-2 font-semibold">{e.winner ? "🏆 Winner" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}
