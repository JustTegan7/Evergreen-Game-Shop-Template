import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { ShopForm } from "../../components/shop/ShopForm";
import { Block, panel } from "../../components/shop/Panel";
import { ButtonLink } from "../../components/ui/Button";
import { inboxAction } from "../shop-actions";
import { pageMetadata } from "../../lib/seo";
import { shopConfig } from "../../lib/shop-config";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Game Store Parties & Private Events",
  description: `Book ${siteConfig.businessName} for birthday parties, D&D campaign tables, private tournaments and team nights. See packages and request a date.`,
  path: "/book-the-space",
});

export default function BookTheSpacePage() {
  const pk = shopConfig.space.packages;
  return (
    <>
      <PageHeader
        eyebrow="Book the space"
        title="Parties, D&D tables & private events"
        intro="Yes, you can book our play space. Birthday parties, a reserved table for your D&D campaign, or the whole room for a private tournament or team night."
      >
        <ButtonLink href="#request">Request a date</ButtonLink>
      </PageHeader>
      <Container className="max-w-5xl">
        <Block title="Packages">
          <ul className="grid gap-4 md:grid-cols-3">
            {pk.map((p) => (
              <li key={p.name} className={`${panel} flex flex-col`}>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-2xl font-bold text-[var(--color-accent)]">{p.price}</p>
                <p className="text-sm opacity-70">{p.duration}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
                  {p.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Block>
        <Block id="request" title="Request a date" intro="Tell us what you're planning. We'll confirm availability and send the details, usually within a day.">
          <div className="max-w-xl">
            <ShopForm
              action={inboxAction}
              hidden={{ kind: "space", page: "/book-the-space" }}
              phone
              fields={[
                { label: "Package", type: "select", options: [...pk.map((p) => p.name), "Something else"], required: true },
                { label: "Preferred date", type: "date", required: true },
                { label: "Group size", type: "number" },
                { label: "Anything else?", type: "textarea", placeholder: "Ages, games you want to play, food..." },
              ]}
              submitLabel="Request this date"
              leadType="space"
              leadSource="space_request"
              idPrefix="space"
            />
          </div>
        </Block>
      </Container>
    </>
  );
}
