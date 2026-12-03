import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "../../../components/layout/Container";
import { GameChip } from "../../../components/shop/GameChip";
import { ShopForm } from "../../../components/shop/ShopForm";
import { seatsLeft } from "../../../components/shop/EventCard";
import { rsvpAction } from "../../shop-actions";
import { pageMetadata } from "../../../lib/seo";
import { eventBySlug, hasEnded } from "../../../lib/shop-data";
import { siteConfig } from "../../../lib/site-config";
import { gameInfo } from "../../../lib/shop-config";
import { formatFull, formatTime } from "../../../lib/time";
import { dbEnabled } from "../../../lib/db";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await eventBySlug((await params).slug);
  if (!e) return { title: "Event not found" };
  return pageMetadata({
    title: `${e.title}, ${formatFull(e.startsAt)}`,
    description: `${gameInfo(e.game).name} at ${siteConfig.businessName}. ${e.fee} entry${e.format ? `, ${e.format}` : ""}. RSVP online.`,
    path: `/events/${e.slug}`,
  });
}

function googleCalUrl(title: string, start: Date, end: Date, details: string, location: string) {
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const q = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${f(start)}/${f(end)}`, details, location });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export default async function EventPage({ params }: Props) {
  const e = await eventBySlug((await params).slug);
  if (!e) notFound();
  const end = new Date(e.startsAt.getTime() + e.durationMin * 60_000);
  const left = seatsLeft(e);
  const a = siteConfig.address;
  const location = [siteConfig.businessName, a.street, a.city, a.state].filter(Boolean).join(", ");
  const past = hasEnded(e);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.startsAt.toISOString(),
    endDate: end.toISOString(),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    description: e.description || `${gameInfo(e.game).name} event. ${e.format}`.trim(),
    location: {
      "@type": "Place",
      name: siteConfig.businessName,
      ...(a.street
        ? { address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.state, postalCode: a.postalCode, addressCountry: "US" } }
        : {}),
    },
    organizer: { "@type": "Organization", name: siteConfig.businessName, url: siteConfig.url },
    offers: {
      "@type": "Offer",
      price: (e.fee.match(/[\d.]+/)?.[0] ?? "0"),
      priceCurrency: "USD",
      availability: left === 0 ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      url: `${siteConfig.url}/events/${e.slug}`,
    },
  };

  const facts: [string, string][] = [
    ["When", `${formatFull(e.startsAt)} to ${formatTime(end)}`],
    ["Entry", e.fee],
    ...(e.format ? ([["Format", e.format]] as [string, string][]) : []),
    ...(e.prizes ? ([["Prizes", e.prizes]] as [string, string][]) : []),
    ...(e.recurrenceNote ? ([["Repeats", e.recurrenceNote]] as [string, string][]) : []),
    ["Seats", left == null ? "No limit" : left === 0 ? "Full" : `${left} of ${e.capacity} left`],
  ];

  return (
    <article className="py-10 sm:py-14">
      {!e.sample && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      )}
      <Container className="max-w-3xl">
        <p className="mb-4 text-sm">
          <Link href="/events" className="underline">← All events</Link>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <GameChip game={e.game} />
          {e.beginner && <span className="rounded-full bg-[var(--color-accent)]/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--color-accent)]">Beginner friendly</span>}
          {e.sample && <span className="rounded-full border border-dashed border-[var(--color-border)] px-2 py-0.5 text-xs opacity-70" data-sample="true">Sample event</span>}
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{e.title}</h1>

        <dl className="mt-8 grid gap-x-6 gap-y-3 rounded-[min(var(--radius),24px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:grid-cols-[8rem_1fr]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-sm opacity-70">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        {e.description && <p className="mt-8 whitespace-pre-line text-lg opacity-90">{e.description}</p>}

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <a href={googleCalUrl(e.title, e.startsAt, end, `${siteConfig.url}/events/${e.slug}`, location)} target="_blank" rel="noopener noreferrer" className="underline">
            Add to Google Calendar
          </a>
          <a href={`/events/${e.slug}/calendar.ics`} className="underline">Add to Apple / Outlook calendar</a>
        </div>

        <section aria-labelledby="rsvp" className="mt-10 border-t border-[var(--color-border)] pt-8">
          <h2 id="rsvp" className="text-2xl font-bold">RSVP</h2>
          {e.sample ? (
            <p className="mt-3 opacity-80">This is a sample event. Real events added by the shop open for RSVPs here.</p>
          ) : past ? (
            <p className="mt-3 opacity-80">This event has ended. <Link href="/events" className="underline">See upcoming events</Link>.</p>
          ) : !dbEnabled() ? (
            <p className="mt-3 opacity-80">Online RSVPs aren&apos;t switched on yet. Just show up, or {siteConfig.phone ? `call ${siteConfig.phone}` : "contact the shop"} to save a seat.</p>
          ) : (
            <div className="mt-4 max-w-xl">
              {left !== 0 && <p className="mb-4 opacity-80">Save your seat. It&apos;s free to RSVP; pay the entry fee at the shop.</p>}
              <ShopForm
                action={rsvpAction}
                hidden={{ slug: e.slug }}
                submitLabel="Save my seat"
                leadType="rsvp"
                leadSource="event_rsvp"
                idPrefix="rsvp"
                closedMessage={
                  left === 0 ? (
                    <p>
                      This event is full. <Link href="/events" className="underline">See other events</Link>, or come by in case of no-shows.
                    </p>
                  ) : undefined
                }
              />
            </div>
          )}
        </section>
      </Container>
    </article>
  );
}
