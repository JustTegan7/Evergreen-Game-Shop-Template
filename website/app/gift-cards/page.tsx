import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { Block, NotSetUp } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Gift Cards",
  description: `Give the gamer in your life a ${siteConfig.businessName} gift card. Good for cards, games, events and table time. Buy online or in store.`,
  path: "/gift-cards",
});

export default function GiftCardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gift cards"
        title="Not sure what they play? Get a gift card."
        intro="Good for singles, sealed product, video games, event entry and table time. Buy online and send it instantly, or pick one up in store."
      >
        {shopConfig.giftCardUrl && (
          <ButtonLink href={shopConfig.giftCardUrl} target="_blank" rel="noopener noreferrer" data-lead="gift_card" data-lead-type="payment">
            Buy a gift card
          </ButtonLink>
        )}
      </PageHeader>
      <Container className="max-w-3xl">
        {!shopConfig.giftCardUrl && (
          <div className="pt-8">
            <NotSetUp>Add the shop&apos;s gift card link (Square, Helcim, Shopify...) as giftCardUrl in shop-config.ts.</NotSetUp>
          </div>
        )}
        <Block title="Great for">
          <ul className="list-disc space-y-2 pl-5 opacity-90">
            <li>Birthdays and holidays, when you don&apos;t know which set they need</li>
            <li>Prize support for your own tournament</li>
            <li>A first deck for someone just getting started</li>
          </ul>
        </Block>
      </Container>
    </>
  );
}
