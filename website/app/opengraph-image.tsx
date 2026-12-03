import { ImageResponse } from "next/og";
import { siteConfig } from "../lib/site-config";
import { brand } from "../lib/brand";

// Auto-generated share image (the picture shown when the site's link is
// shared on Facebook, iMessage, LinkedIn, etc). Built from site-config, so
// every client build gets one for free. To use a custom photo instead, set
// siteConfig.ogImage and delete this file + twitter-image.tsx.
export const alt = siteConfig.defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#171717",
          color: "#ffffff",
        }}
      >
        <div style={{ width: 96, height: 8, background: brand.colors.light.accent, marginBottom: 40 }} />
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>{siteConfig.businessName}</div>
        <div style={{ fontSize: 36, marginTop: 28, opacity: 0.75 }}>{siteConfig.tagline}</div>
        {siteConfig.phone && (
          <div style={{ fontSize: 32, marginTop: 48, color: "#93b4f5" }}>{siteConfig.phone}</div>
        )}
      </div>
    ),
    size
  );
}
