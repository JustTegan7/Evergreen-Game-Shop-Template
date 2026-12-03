#!/usr/bin/env node
/**
 * Launch check: scans the built homepage for anything that would embarrass
 * a client site or cost it customers. Run after `npm run build`:
 *
 *   npm run launch-check
 *
 * Template mode (clientSlug is still "client-site"): problems print as
 * warnings and the check passes, since the template is MEANT to have
 * placeholders. Client mode (clientSlug changed) or LAUNCH_CHECK_STRICT=1:
 * any problem fails the check, so it blocks merging in CI.
 *
 * Mirrors the main checks of Evergreen's free site check
 * (evergreendigitalco.com) so a site passes ours before it ships.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const htmlPath = join(root, ".next/server/app/index.html");
if (!existsSync(htmlPath)) {
  console.error("launch-check: no built homepage found. Run `npm run build` first.");
  process.exit(1);
}
const html = readFileSync(htmlPath, "utf8");
const config = readFileSync(join(root, "lib/site-config.ts"), "utf8");
const templateMode = /clientSlug:\s*"client-site"/.test(config) && process.env.LAUNCH_CHECK_STRICT !== "1";

const text = html
  .replace(/<script[\s\S]*?<\/script>/g, " ")
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&#x27;|&#39;/g, "'")
  .replace(/&amp;/g, "&")
  .replace(/\s+/g, " ");
const meta = (name) =>
  html.match(new RegExp(`<meta[^>]+(?:name|property)="${name}"[^>]+content="([^"]*)"`))?.[1] ??
  html.match(new RegExp(`<meta[^>]+content="([^"]*)"[^>]+(?:name|property)="${name}"`))?.[1];

const results = [];
const check = (ok, label, fix) => results.push({ ok, label, fix });

// 1. Placeholder text left from the template.
const placeholders = [
  "Client Business Name",
  "555-0123",
  "Replace with",
  "Headline goes here",
  "Customer name",
  "Your Name",
  "From $00",
  "Short description of this service",
  "Tagline Goes Here",
  "Add before/after photos",
].filter((p) => text.includes(p));
check(!placeholders.length, "No template placeholder text", `Still on the page: ${placeholders.map((p) => `"${p}"`).join(", ")}`);

// Game shop: sample events / missing links render with data-sample="true".
const pages = ["index", "events", "preorders", "shop", "membership", "gift-cards"]
  .map((n) => join(root, `.next/server/app/${n}.html`))
  .filter((p) => existsSync(p));
const samplePages = pages.filter((p) => readFileSync(p, "utf8").includes('data-sample="true"')).map((p) => "/" + p.split("/").pop().replace(".html", "").replace("index", ""));
check(!samplePages.length, "No sample events or missing shop links", `Sample content on: ${samplePages.join(", ")}. Add real events in /admin and links in lib/shop-config.ts`);

const sample = meta("evergreen:sample-content");
check(!sample, "All content filled in (no preset sample copy)", `Using sample copy for: ${sample}. Fill these in under content in lib/site-config.ts`);

// 2. First impression.
check(/href="tel:/.test(html), "Tap-to-call phone number", "Set phone in lib/site-config.ts");
check(/<h1[\s>]/.test(html) && (html.match(/<h1[\s>]/g) || []).length === 1, "Exactly one main heading (h1)", "The page needs exactly one <h1>");

// 3. Trust.
check(/id="reviews"/.test(html) || /"@type":"Person"/.test(html), "Reviews on the homepage", "Add reviews in lib/site-config.ts and keep \"reviews\" in the sections");
check(/href="\/privacy"/.test(html), "Privacy policy link", "Keep the Privacy link in the footer");

// 4. Findability.
const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
check(title.length >= 15 && title.length <= 65, `Page title length (${title.length} chars)`, "Aim for 15 to 65 characters in defaultTitle");
const desc = meta("description") ?? "";
check(desc.length >= 70 && desc.length <= 165, `Search description length (${desc.length} chars)`, "Aim for 70 to 165 characters in defaultDescription");
check(Boolean(meta("og:image")), "Share image (Open Graph)", "Keep app/opengraph-image.tsx or set ogImage");
check(/application\/ld\+json/.test(html), "Business info for Google (JSON-LD)", "Keep the JSON-LD script in app/layout.tsx");
const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
const onVercel = Boolean(process.env.VERCEL);
check(
  !onVercel || !/localhost|example\.com/.test(canonical),
  "Canonical address is the real site",
  `Canonical is ${canonical}. Set NEXT_PUBLIC_SITE_URL in Vercel`
);

// 5. Local presence.
const isPerson = /"@type":"Person"/.test(html);
check(isPerson || /openingHoursSpecification|Hours/.test(html), "Business hours listed", "Set hours or hoursNote in lib/site-config.ts");

// 6. Behind the scenes.
const imgs = html.match(/<img\b[^>]*>/g) || [];
const noAlt = imgs.filter((t) => !/\salt="[^"]+"/.test(t) && !/aria-hidden="true"/.test(t));
check(!noAlt.length, `Image descriptions (alt text) on ${imgs.length} image(s)`, `${noAlt.length} image(s) missing alt text`);
check(!/next\.svg|vercel\.svg/.test(html), "No stock Next.js/Vercel images", "Remove stock template images");

// Report.
const failed = results.filter((r) => !r.ok);
console.log(`\nEvergreen launch check (${templateMode ? "template mode: warnings only" : "client mode: strict"})\n`);
for (const r of results) {
  console.log(`  ${r.ok ? "✓" : templateMode ? "!" : "✕"} ${r.label}${r.ok ? "" : `\n      → ${r.fix}`}`);
}
console.log(`\n${results.length - failed.length}/${results.length} passed.`);
console.log("Not checked here (do by hand): Google Analytics ID set in Vercel, contact form email arrives, Google Business Profile matches.\n");

if (failed.length && !templateMode) process.exit(1);
