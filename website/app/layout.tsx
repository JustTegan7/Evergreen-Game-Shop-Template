import type { Metadata } from "next";
import "./globals.css";
import { baseMetadata } from "../lib/seo";
import { localBusinessSchema } from "../lib/structured-data";
import { siteConfig } from "../lib/site-config";
import { brandCss } from "../lib/brand";
import { fontVariables } from "../lib/fonts";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCss() }} />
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
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* One tiny delegated listener instead of hydrating components:
            fires the GA4 lead event for any link with data-lead (tap-to-call,
            booking buttons) and closes the mobile menu after a tap. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var s=a.getAttribute("data-lead");if(s&&window.gtag)window.gtag("event","generate_lead",{lead_source:s});var d=a.closest("details[data-menu]");if(d)d.open=false;});`,
          }}
        />
      </body>
    </html>
  );
}
