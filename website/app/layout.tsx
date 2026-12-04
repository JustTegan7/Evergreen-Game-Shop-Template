import type { Metadata, Viewport } from "next";
import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import "./globals.css";
import { baseMetadata } from "../lib/seo";
import { localBusinessSchema } from "../lib/structured-data";
import { siteConfig } from "../lib/site-config";
import { placeholderFields } from "../lib/content";
import { brand, brandCss } from "../lib/brand";
import { MantineRoot } from "../components/MantineRoot";
import { colorScheme } from "../lib/color-scheme";
import { fontVariables } from "../lib/fonts";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { ActionBar } from "../components/shop/ActionBar";

export const metadata: Metadata = baseMetadata;

// Mobile baseline: browser bar matches the brand background, content can use
// the full screen on notched phones (safe areas handled in globals.css), and
// the on-screen keyboard resizes the page instead of covering form fields.
// Zoom is never disabled (accessibility).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: brand.colors.light.background },
    { media: "(prefers-color-scheme: dark)", color: (brand.colors.dark ?? brand.colors.light).background },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      {...mantineHtmlProps}
      className={`${fontVariables} h-full antialiased`}
    >
      <head>
        <ColorSchemeScript defaultColorScheme={colorScheme} forceColorScheme={colorScheme === "auto" ? undefined : colorScheme} />
        <style dangerouslySetInnerHTML={{ __html: brandCss() }} />
        {/* Read by scripts/launch-check.mjs; disappears once all content is filled in. */}
        {placeholderFields.length > 0 && <meta name="evergreen:sample-content" content={placeholderFields.join(",")} />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()).replace(/</g, "\\u003c") }}
        />
        {siteConfig.gaMeasurementId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${siteConfig.gaMeasurementId}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-[var(--color-accent-foreground)]"
        >
          Skip to content
        </a>
        <MantineRoot>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ActionBar />
        </MantineRoot>
        {/* One tiny delegated listener instead of hydrating components:
            closes the mobile menu after a tap, and fires the GA4
            generate_lead event (same shape as trackLead in lib/analytics.ts)
            for links with data-lead / data-lead-type, plus ANY tel: or
            mailto: link, even ones typed into page copy. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var d=a.closest("details[data-menu]");if(d)d.open=false;var h=a.getAttribute("href")||"",s=a.getAttribute("data-lead"),t=a.getAttribute("data-lead-type")||(h.indexOf("tel:")===0?"call":h.indexOf("mailto:")===0?"email":"");if((s||t)&&window.gtag)window.gtag("event","generate_lead",{lead_source:s||t+"_link",lead_type:t||"other",site_id:${JSON.stringify(siteConfig.clientSlug).replace(/</g, "\\u003c")}});});`,
          }}
        />
      </body>
    </html>
  );
}
