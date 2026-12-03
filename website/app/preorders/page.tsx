import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { GameChip } from "../../components/shop/GameChip";
import { ShopForm } from "../../components/shop/ShopForm";
import { Block, NotSetUp, panel } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { dropEntryAction, inboxAction } from "../shop-actions";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { openDrops } from "../../lib/shop-data";
import { formatDate, formatFull } from "../../lib/time";
import { siteConfig } from "../../lib/site-config";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Preorders, Releases & Fair Drops",
  description: `Preorder new sets with a deposit at ${siteConfig.businessName}, and enter fair drops for hot releases. One entry per person, regulars first.`,
  path: "/preorders",
});

export default async function PreordersPage() {
  const drops = await openDrops();
  const fmtDate = (s: string) => formatDate(new Date(s + "T12:00:00Z"));
  return (
    <>
      <PageHeader
        eyebrow="Preorders & releases"
        title="Get the new sets, fairly"
        intro="Reserve upcoming releases with a small deposit, and for the hottest products, enter a fair drop instead of camping out. One entry per person, members and regulars first."
      />
      <Container className="max-w-4xl">
        {drops.length > 0 && (
          <Block id="drops" title="Open fair drops" intro="Enter once per drop. Winners are emailed and have 48 hours to pick up and pay.">
            <ul className="grid gap-6">
              {drops.map((d) => (
                <li key={d.id} id={`drop-${d.slug}`} className={panel}>
                  <GameChip game={d.game} />
                  <h3 className="mt-2 text-xl font-semibold">{d.title}</h3>
                  <p className="mt-1 text-sm opacity-75">
                    Entries close {formatFull(d.entryClosesAt)} · {d.winners} winners
                    {d.perCustomerLimit && ` · Limit ${d.perCustomerLimit}`} · {d.entryCount} entered
                  </p>
                  {d.description && <p className="mt-3 opacity-90">{d.description}</p>}
                  <div className="mt-5">
                    <ShopForm action={dropEntryAction} hidden={{ drop_id: d.id }} phone submitLabel="Enter the drop" leadType="drop_entry" leadSource="fair_drop" idPrefix={`drop-${d.id}`} />
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block id="preorders" title="Upcoming releases" intro="Pay a deposit to lock in your copy. The rest is due at pickup.">
          <ul className="grid gap-4 sm:grid-cols-2">
            {shopConfig.preorders.map((p) => (
              <li key={p.title} className={`${panel} flex flex-col`}>
                <GameChip game={p.game} />
                <h3 className="mt-2 font-semibold [overflow-wrap:anywhere]">{p.title}</h3>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  <dt className="opacity-70">Release</dt>
                  <dd>{fmtDate(p.releaseDate)}</dd>
                  <dt className="opacity-70">Price</dt>
                  <dd>{p.price}</dd>
                  <dt className="opacity-70">Deposit</dt>
                  <dd>{p.deposit}</dd>
                  <dt className="opacity-70">Order by</dt>
                  <dd>{fmtDate(p.deadline)}</dd>
                </dl>
                <div className="mt-auto pt-4">
                  {p.depositUrl ? (
                    <ButtonLink href={p.depositUrl} target="_blank" rel="noopener noreferrer" data-lead="preorder_deposit" data-lead-type="preorder">
                      Pay {p.deposit} deposit
                    </ButtonLink>
                  ) : (
                    <NotSetUp>Deposit link not added yet. Use the request form below.</NotSetUp>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="request" title="Request a preorder" intro="Don't see it? Tell us what you want and we'll confirm availability and the deposit.">
          <div className="max-w-xl">
            <ShopForm
              action={inboxAction}
              hidden={{ kind: "preorder", page: "/preorders" }}
              phone
              fields={[
                { label: "Product", required: true, placeholder: "Set name + product (e.g. Booster box)" },
                { label: "Quantity", type: "number" },
              ]}
              submitLabel="Request preorder"
              leadType="preorder"
              leadSource="preorder_request"
              idPrefix="preorder"
            />
          </div>
        </Block>

        <Block id="policy" title="Release policy">
          <ul className="list-disc space-y-2 pl-5 opacity-90">
            {shopConfig.drops.policy.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Block>
      </Container>
    </>
  );
}
