import Link from "next/link";
import { Hero } from "../components/sections/Hero";
import { Section } from "../components/sections/Section";
import { ButtonLink } from "../components/ui/Button";
import { Reviews } from "../components/sections/Reviews";
import { Faq } from "../components/sections/Faq";
import { ServiceAreaMap } from "../components/sections/ServiceAreaMap";
import { EventCard } from "../components/shop/EventCard";
import { GameChip } from "../components/shop/GameChip";
import { content } from "../lib/content";
import { shopConfig } from "../lib/shop-config";
import { openDrops, upcomingEvents } from "../lib/shop-data";
import { formatFull } from "../lib/time";

// Refresh event data (seats left) at most once a minute; RSVPs refresh instantly.
export const revalidate = 60;

/**
 * Game shop homepage, money-first (docs/GAME-SHOP.md): sell the room and the
 * community, not product prices. Next events with seats left lead.
 */
export default async function Home() {
  const [events, drops] = await Promise.all([upcomingEvents(3), openDrops()]);
  const card = "rounded-[min(var(--radius),24px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8";

  return (
    <>
      <Hero
        eyebrow={content.hero.eyebrow}
        headline={content.hero.headline}
        subhead={content.hero.subhead}
        actions={
          <>
            <ButtonLink href="/events">See this week&apos;s events</ButtonLink>
            <ButtonLink href="/new-players" variant="secondary">
              New? Start here
            </ButtonLink>
          </>
        }
      />

      <Section id="events" eyebrow="This week" heading="Next events">
        <ul className="mx-auto grid max-w-3xl gap-3">
          {events.map((e) => (
            <li key={e.slug}>
              <EventCard event={e} />
            </li>
          ))}
        </ul>
        {events.length === 0 && <p className="text-center opacity-70">New events are posted every week. Check back soon.</p>}
        <p className="mt-6 text-center">
          <Link href="/events" className="font-semibold underline underline-offset-4">
            All events and the calendar →
          </Link>
        </p>
      </Section>

      {drops.length > 0 && (
        <Section id="drops" eyebrow="Fair drops" heading="Hot release? Enter the drawing">
          <ul className="mx-auto grid max-w-3xl gap-3">
            {drops.slice(0, 2).map((d) => (
              <li key={d.id} className={`${card} flex flex-wrap items-center gap-4`}>
                <div className="min-w-0 flex-1">
                  <GameChip game={d.game} />
                  <p className="mt-2 font-semibold">{d.title}</p>
                  <p className="text-sm opacity-75">Entries close {formatFull(d.entryClosesAt)}</p>
                </div>
                <ButtonLink href={`/preorders#drop-${d.slug}`}>Enter</ButtonLink>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="games" eyebrow="What we play" heading="Games we carry" description="Singles, sealed product, accessories and a table to play at.">
        <ul className="flex flex-wrap justify-center gap-2">
          {shopConfig.games
            .filter((g) => g.key !== "other")
            .map((g) => (
              <li key={g.key}>
                <GameChip game={g.key} className="px-4 py-2 text-sm" />
              </li>
            ))}
        </ul>
      </Section>

      <Section id="more">
        <div className="grid gap-6 md:grid-cols-2">
          <div className={card}>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">Sell to us</p>
            <h2 className="mt-2 text-2xl font-bold">Turn your collection into credit</h2>
            <p className="mt-3 opacity-80">
              We pay <strong>{shopConfig.buylist.cashPercent}%</strong> of market in cash or{" "}
              <strong>{shopConfig.buylist.creditPercent}%</strong> in store credit for cards, sealed product and games.
            </p>
            <ButtonLink href="/sell" variant="secondary" className="mt-5">
              How selling works
            </ButtonLink>
          </div>
          <div className={card}>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-accent)]">Book the space</p>
            <h2 className="mt-2 text-2xl font-bold">Parties, D&amp;D tables, private events</h2>
            <p className="mt-3 opacity-80">
              {shopConfig.space.packages.map((p) => `${p.name} (${p.price})`).join(" · ")}
            </p>
            <ButtonLink href="/book-the-space" variant="secondary" className="mt-5">
              See packages
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Reviews />

      <Section id="new-players" eyebrow="Never played?" heading="Everyone was new once" description="Free learn-to-play nights, loaner decks, and staff who are happy to teach.">
        <div className="text-center">
          <ButtonLink href="/new-players">Start here</ButtonLink>
        </div>
      </Section>

      <Faq />
      <ServiceAreaMap />
    </>
  );
}
