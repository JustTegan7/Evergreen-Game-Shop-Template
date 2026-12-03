import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/site-config";
import { mainNav, moreNav } from "../lib/nav";
import { upcomingEvents } from "../lib/shop-data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages = ["/", ...mainNav.map((n) => n.href), ...moreNav.map((n) => n.href), "/accessibility", "/privacy", "/terms"];
  const events = (await upcomingEvents()).filter((e) => !e.sample);
  return [
    ...pages.map((p) => ({
      url: `${siteConfig.url}${p === "/" ? "" : p}`,
      lastModified: now,
      changeFrequency: (p === "/" || p === "/events" || p === "/preorders" ? "daily" : "monthly") as "daily" | "monthly",
      priority: p === "/" ? 1 : 0.7,
    })),
    ...events.map((e) => ({ url: `${siteConfig.url}/events/${e.slug}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.6 })),
  ];
}
