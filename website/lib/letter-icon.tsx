import { ImageResponse } from "next/og";
import { siteConfig } from "./site-config";
import { brand } from "./brand";

/** Square icon: the business's first letter on the brand accent color. */
export function letterIcon(px: number) {
  const letter = siteConfig.businessName.trim().charAt(0).toUpperCase() || "E";
  const c = brand.colors.light;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: c.accent,
          color: c.accentForeground,
          fontSize: px * 0.6,
          fontWeight: 700,
          borderRadius: px * 0.2,
        }}
      >
        {letter}
      </div>
    ),
    { width: px, height: px }
  );
}
