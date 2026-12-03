import { isAdmin } from "../../../../lib/admin-auth";
import { dbEnabled, query } from "../../../../lib/db";

/** CSV export of the email list (admin only). */
export async function GET() {
  if (!(await isAdmin()) || !dbEnabled()) return new Response("Not allowed", { status: 403 });
  const rows = await query<{ email: string; source: string; created_at: string }>(
    `SELECT email, source, created_at FROM subscribers WHERE NOT unsubscribed ORDER BY created_at`
  );
  // Quote every cell; prefix formula-like values so spreadsheets don't execute them.
  const cell = (v: string) => `"${String(v).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
  const csv = ["email,source,signed_up", ...rows.map((r) => [r.email, r.source, new Date(r.created_at).toISOString()].map(cell).join(","))].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="email-list.csv"' },
  });
}
