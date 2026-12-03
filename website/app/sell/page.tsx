import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { ShopForm } from "../../components/shop/ShopForm";
import { Block, panel } from "../../components/shop/Panel";
import { inboxAction } from "../shop-actions";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Sell Your Cards & Games",
  description: `${siteConfig.businessName} buys cards, sealed product and video games. ${shopConfig.buylist.cashPercent}% of market in cash or ${shopConfig.buylist.creditPercent}% in store credit.`,
  path: "/sell",
});

export default function SellPage() {
  const b = shopConfig.buylist;
  return (
    <>
      <PageHeader
        eyebrow="Sell to us"
        title="Yes, we buy cards and games"
        intro={`We pay ${b.cashPercent}% of current market price in cash, or ${b.creditPercent}% in store credit. Store credit always pays more.`}
      />
      <Container className="max-w-4xl">
        <Block title="Cash or credit">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={panel}>
              <p className="text-5xl font-bold tabular-nums">{b.cashPercent}%</p>
              <p className="mt-1 opacity-80">of market price, paid in cash</p>
            </div>
            <div className={`${panel} border-[var(--color-accent)]`}>
              <p className="text-5xl font-bold tabular-nums text-[var(--color-accent)]">{b.creditPercent}%</p>
              <p className="mt-1 opacity-80">of market price, in store credit</p>
            </div>
          </div>
        </Block>

        <Block title="What we're buying">
          <ul className="flex flex-wrap gap-2">
            {b.buys.map((x) => (
              <li key={x} className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm">{x}</li>
            ))}
          </ul>
          {b.featured.length > 0 && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full max-w-xl text-left text-sm">
                <caption className="mb-2 text-left font-semibold">Featured buylist</caption>
                <thead>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="py-2 pr-4">Item</th>
                    <th className="py-2 pr-4 text-right">Cash</th>
                    <th className="py-2 text-right">Credit</th>
                  </tr>
                </thead>
                <tbody>
                  {b.featured.map((f) => (
                    <tr key={f.name} className="border-b border-[var(--color-border)]">
                      <td className="py-2 pr-4">{f.name}</td>
                      <td className="py-2 pr-4 text-right tabular-nums">{f.cash}</td>
                      <td className="py-2 text-right font-semibold tabular-nums">{f.credit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Block>

        <Block title="How it works">
          <ol className="grid gap-4 sm:grid-cols-3">
            {b.steps.map((s, i) => (
              <li key={s} className={panel}>
                <span className="text-sm font-bold text-[var(--color-accent)]">Step {i + 1}</span>
                <p className="mt-2">{s}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="form" title="Tell us what you have" intro="We'll reply with an estimate or a time to bring it in.">
          <div className="max-w-xl">
            <ShopForm
              action={inboxAction}
              hidden={{ kind: "buylist", page: "/sell" }}
              phone
              fields={[
                { label: "What are you selling?", type: "textarea", required: true, placeholder: "e.g. 200 Pokémon bulk, a few holos, 3 sealed booster boxes" },
                { label: "Cash or credit?", type: "select", options: ["Store credit", "Cash", "Not sure yet"] },
              ]}
              submitLabel="Send to the shop"
              leadType="buylist"
              leadSource="buylist_form"
              idPrefix="sell"
            />
          </div>
        </Block>
      </Container>
    </>
  );
}
