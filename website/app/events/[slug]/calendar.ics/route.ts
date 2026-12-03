import { eventBySlug } from "../../../../lib/shop-data";
import { siteConfig } from "../../../../lib/site-config";

/** Calendar file for Apple Calendar / Outlook. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const e = await eventBySlug((await params).slug);
  if (!e) return new Response("Not found", { status: 404 });
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const a = siteConfig.address;
  const end = new Date(e.startsAt.getTime() + e.durationMin * 60_000);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Evergreen Digital//Game Shop//EN",
    "BEGIN:VEVENT",
    `UID:${e.slug}@${new URL(siteConfig.url).host}`,
    `DTSTAMP:${f(new Date())}`,
    `DTSTART:${f(e.startsAt)}`,
    `DTEND:${f(end)}`,
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc([siteConfig.businessName, a.street, a.city, a.state].filter(Boolean).join(", "))}`,
    `DESCRIPTION:${esc(`${e.fee} entry. ${siteConfig.url}/events/${e.slug}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": `attachment; filename="${e.slug}.ics"` },
  });
}
