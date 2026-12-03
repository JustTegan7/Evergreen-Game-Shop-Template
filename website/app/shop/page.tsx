import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { Block, NotSetUp, panel } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Shop Singles, Sealed & Used Games",
  description: `Shop singles, sealed product and used games from ${siteConfig.businessName} online${shopConfig.store.localPickup ? ", with free local pickup" : ""}.`,
  path: "/shop",
});

export default function ShopPage() {
  const s = shopConfig.store;
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Shop online, pick up in store"
        intro={`Browse singles, sealed product and used games from home${s.localPickup ? ", then pick them up for free next time you're in" : ""}.`}
      >
        {s.url && (
          <ButtonLink href={s.url} target="_blank" rel="noopener noreferrer" data-lead="shop_store" data-lead-type="store">
            Open the online store
          </ButtonLink>
        )}
      </PageHeader>
      <Container className="max-w-4xl">
        {!s.url && <div className="pt-8"><NotSetUp>Add the shop&apos;s existing store link (TCGplayer Pro, Shopify, Square...) in shop-config.ts.</NotSetUp></div>}
        <Block title="What you'll find">
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.categories.map((c) => (
              <li key={c} className={panel}>
                <p className="font-semibold">{c}</p>
              </li>
            ))}
          </ul>
          {s.provider && <p className="mt-4 text-sm opacity-70">Store powered by {s.provider}.</p>}
        </Block>
        {s.localPickup && (
          <Block title="Free local pickup" intro="Choose local pickup at checkout. We'll email you when it's ready, usually the same day." />
        )}
      </Container>
    </>
  );
}
