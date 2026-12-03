import { shopConfig } from "../../../../lib/shop-config";
import { dbEnabled } from "../../../../lib/db";
import { upcomingEvents } from "../../../../lib/shop-data";
import { sendWeeklyEmail } from "../../../../lib/shop-email";

/**
 * Weekly "this week at the shop" email. Vercel Cron calls this every
 * Monday (vercel.json) with Authorization: Bearer <CRON_SECRET>.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  if (!shopConfig.weeklyEmail.enabled || !dbEnabled()) return Response.json({ ok: true, sent: 0, skipped: "disabled" });
  const weekAhead = Date.now() + 7 * 86400_000;
  const events = (await upcomingEvents()).filter((e) => e.startsAt.getTime() < weekAhead);
  const sent = await sendWeeklyEmail(events);
  return Response.json({ ok: true, sent, events: events.length });
}
