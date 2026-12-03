import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { EventCard } from "../../components/shop/EventCard";
import { Block, panel } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { upcomingEvents } from "../../lib/shop-data";
import { siteConfig } from "../../lib/site-config";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "New Players Start Here",
  description: `Never played Magic, Pokémon or Lorcana? ${siteConfig.businessName} runs free learn-to-play nights with loaner decks. No experience needed.`,
  path: "/new-players",
});

export default async function NewPlayersPage() {
  const beginner = (await upcomingEvents()).filter((e) => e.beginner).slice(0, 4);
  return (
    <>
      <PageHeader
        eyebrow="New players"
        title="Never played? Start here."
        intro="You don't need a deck, experience or friends to come in. Learn-to-play nights are free, we lend you a deck, and everyone at the table was new once."
      >
        <ButtonLink href="/events">See beginner events</ButtonLink>
      </PageHeader>
      <Container className="max-w-4xl">
        <Block title="Three easy steps">
          <ol className="grid gap-4 sm:grid-cols-3">
            {shopConfig.newPlayers.steps.map((s, i) => (
              <li key={s.title} className={panel}>
                <span className="text-sm font-bold text-[var(--color-accent)]">Step {i + 1}</span>
                <h3 className="mt-1 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm opacity-80">{s.text}</p>
              </li>
            ))}
          </ol>
        </Block>
        {beginner.length > 0 && (
          <Block title="Upcoming beginner-friendly events">
            <ul className="grid gap-3">
              {beginner.map((e) => (
                <li key={e.slug}>
                  <EventCard event={e} />
                </li>
              ))}
            </ul>
          </Block>
        )}
        <Block title="What to expect">
          <ul className="list-disc space-y-2 pl-5 opacity-90">
            <li>A staff member or volunteer teaches the rules at the table.</li>
            <li>Loaner decks are free to use. Keep playing as long as you like.</li>
            <li>Nobody expects you to know the meta. Ask anything.</li>
            <li>Parents are welcome to stay and learn too.</li>
          </ul>
        </Block>
      </Container>
    </>
  );
}
