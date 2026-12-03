import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { EventCard } from "../../components/shop/EventCard";
import { EventsBrowser } from "../../components/shop/EventsBrowser";
import { SubscribeForm } from "../../components/shop/SubscribeForm";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { upcomingEvents } from "../../lib/shop-data";
import { siteConfig } from "../../lib/site-config";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Events & Tournaments",
  description: `Weekly game nights, tournaments and learn-to-play events at ${siteConfig.businessName}. See seats left and RSVP online.`,
  path: "/events",
});

export default async function EventsPage() {
  const events = await upcomingEvents();
  const cards = Object.fromEntries(events.map((e) => [e.slug, <EventCard key={e.slug} event={e} />]));
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Events & tournaments"
        intro="Weekly events for every skill level. Pick a game, see how many seats are left, and RSVP in seconds. Beginner friendly events include loaner decks and a rules walkthrough."
      />
      <section className="py-10 sm:py-14">
        <Container className="max-w-4xl">
          <h2 className="sr-only">Upcoming events</h2>
          <EventsBrowser
            events={events.map((e) => ({ slug: e.slug, game: e.game, startsAt: e.startsAt, title: e.title }))}
            cards={cards}
            games={shopConfig.games}
            timezone={shopConfig.timezone}
          />
          <div className="mt-12 max-w-md">
            <SubscribeForm source="events" id="events-subscribe" />
          </div>
        </Container>
      </section>
    </>
  );
}
