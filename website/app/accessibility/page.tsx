import type { Metadata } from "next";
import { Container } from "../../components/layout/Container";
import { PageHeader } from "../../components/shop/PageHeader";
import { pageMetadata } from "../../lib/seo";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility Statement",
  description: `${siteConfig.businessName}'s commitment to an accessible website (WCAG 2.2 AA) and how to report a problem.`,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  const contact = [siteConfig.phone && `call ${siteConfig.phone}`, siteConfig.email && `email ${siteConfig.email}`].filter(Boolean).join(" or ");
  return (
    <>
      <PageHeader eyebrow="Accessibility" title="Accessibility statement" />
      <Container className="max-w-3xl space-y-5 py-10 text-lg opacity-90">
        <p>
          {siteConfig.businessName} wants everyone to be able to use this website. It is built to meet the Web Content Accessibility
          Guidelines (WCAG) 2.2 at level AA: readable color contrast, text descriptions for images, full keyboard navigation, labeled
          form fields, visible focus outlines, and support for screen readers and reduced-motion settings.
        </p>
        <p>We don&apos;t use accessibility overlay widgets. Accessibility is built into the site itself.</p>
        <p>
          If anything on the site is hard to use, please {contact || "contact us"} and tell us the page and the problem. We&apos;ll fix it
          and help you with whatever you were trying to do in the meantime.
        </p>
      </Container>
    </>
  );
}
