import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { Block, panel } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Play Space & House Rules",
  description: `${shopConfig.playSpace.tables} tables for open play at ${siteConfig.businessName}. Table fees, open play hours and our code of conduct.`,
  path: "/play-space",
});

export default function PlaySpacePage() {
  const p = shopConfig.playSpace;
  return (
    <>
      <PageHeader eyebrow="Play space" title="Come in and play" intro={`${p.tables} tables for open play, events and campaigns. ${p.openPlay}`}>
        <ButtonLink href="/book-the-space" variant="secondary">Reserve a table or party</ButtonLink>
      </PageHeader>
      <Container className="max-w-4xl">
        <Block title="The basics">
          <dl className="grid gap-4 sm:grid-cols-3">
            {[
              ["Tables", String(p.tables)],
              ["Open play", p.openPlay],
              ["Table fee", p.tableFee],
            ].map(([k, v]) => (
              <div key={k} className={panel}>
                <dt className="text-sm opacity-70">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Block>
        <Block title="House rules & code of conduct" intro="So everyone, from first-timers to grinders, has a good time.">
          <ul className="list-disc space-y-2 pl-5 opacity-90">
            {p.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Block>
      </Container>
    </>
  );
}
