import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { ShopForm } from "../../components/shop/ShopForm";
import { Block, NotSetUp, panel } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { inboxAction } from "../shop-actions";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Membership",
  description: `Join ${siteConfig.businessName}: free weekly event entry, discounts on singles and first priority in fair drops for hot releases.`,
  path: "/membership",
});

export default function MembershipPage() {
  const tiers = shopConfig.membership.tiers;
  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="Play more, pay less, get first dibs"
        intro="Members get free event entry, discounts and top priority in fair drops for hot releases. Cancel anytime."
      />
      <Container className="max-w-4xl">
        <Block title="Pick a tier">
          <ul className="grid gap-4 md:grid-cols-2">
            {tiers.map((t, i) => (
              <li key={t.name} className={`${panel} flex flex-col ${i === tiers.length - 1 ? "border-[var(--color-accent)]" : ""}`}>
                <h3 className="text-xl font-semibold">{t.name}</h3>
                <p className="mt-1 text-3xl font-bold">{t.price}</p>
                <ul className="mt-4 space-y-2">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden="true" className="text-[var(--color-accent)]">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  {t.checkoutUrl ? (
                    <ButtonLink href={t.checkoutUrl} target="_blank" rel="noopener noreferrer" data-lead={`membership_${t.name.toLowerCase()}`} data-lead-type="membership" className="w-full">
                      Join {t.name}
                    </ButtonLink>
                  ) : (
                    <NotSetUp>Checkout link not added yet. Ask about joining below.</NotSetUp>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Block>
        <Block id="ask" title="Questions about membership?">
          <div className="max-w-xl">
            <ShopForm
              action={inboxAction}
              hidden={{ kind: "membership", page: "/membership" }}
              fields={[
                { label: "Tier", type: "select", options: tiers.map((t) => t.name) },
                { label: "Question", type: "textarea" },
              ]}
              submitLabel="Send"
              leadType="membership"
              leadSource="membership_question"
              idPrefix="member"
            />
          </div>
        </Block>
      </Container>
    </>
  );
}
