import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { Block, panel } from "../../components/shop/Panel";
import { ServiceAreaMap } from "../../components/sections/ServiceAreaMap";
import { CallLink } from "../../components/CallLink";
import { pageMetadata } from "../../lib/seo";
import { siteConfig } from "../../lib/site-config";
import { formatTime } from "../../lib/format";

export const metadata: Metadata = pageMetadata({
  title: "Hours & Directions",
  description: `${siteConfig.businessName} hours, address, parking and directions. Late hours on event nights.`,
  path: "/visit",
});

export default function VisitPage() {
  const a = siteConfig.address;
  return (
    <>
      <PageHeader
        eyebrow="Visit"
        title="Hours & directions"
        intro={a.street ? `Find us at ${a.street}, ${a.city}. We stay open late on event nights.` : "We stay open late on event nights."}
      />
      <Container className="max-w-4xl">
        <Block title="Hours">
          <div className={`${panel} max-w-md`}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              {siteConfig.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt className="font-medium">{h.label}</dt>
                  <dd className="tabular-nums">{formatTime(h.opens)} to {formatTime(h.closes)}</dd>
                </div>
              ))}
            </dl>
            {siteConfig.hoursNote && <p className="mt-3 text-sm opacity-80">{siteConfig.hoursNote}</p>}
            <p className="mt-4 text-sm">
              Questions? <CallLink source="visit_call" className="font-semibold underline" />
            </p>
          </div>
        </Block>
      </Container>
      <ServiceAreaMap />
    </>
  );
}
