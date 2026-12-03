# SEO Checklist — every Evergreen Digital client build

Walk this every time a new client site is built from the Evergreen Digital Website Template
base (Karl, Tegan, or Claude) — what the template already automates vs.
what needs a manual pass from Karl/Tegan before or after launch.

## Handled automatically by the template

- [x] Title/meta description via `lib/seo.ts` (reads from `site-config.ts`)
- [x] Open Graph + Twitter card tags
- [x] LocalBusiness JSON-LD, with the specific schema.org type from the
      business-type preset (e.g. `HairSalon`), hours and service area
- [x] FAQPage JSON-LD from the FAQ section
- [x] Auto share image (`app/opengraph-image.tsx`) and browser-tab icon
      (`app/icon.tsx`) from the business name + brand color
- [x] `robots.ts` + `sitemap.ts` (native Next.js routes)
- [x] Canonical URL per page
- [x] Security headers (HSTS, nosniff, frame-options, referrer, permissions)
- [x] Semantic landmarks + skip-to-content link
- [x] GA4 `generate_lead` event wired to the contact form and call/booking/directions links
- [x] Contact form delivers leads (once env vars are set, see `.env.example`)

## Run the launch check

`npm run build && npm run launch-check` (also runs on every PR, with
Lighthouse). On a client site it blocks merging while placeholders remain.

## Needs a manual pass — Claude can draft, but flag these for Karl/Tegan

- [ ] **`lib/site-config.ts` accuracy** — business name, phone, address/service
      area, social links. Wrong NAP (name/address/phone) data actively hurts
      local SEO, so this needs a human sanity check, not just AI-filled copy.
- [ ] **Share image + icon** — the auto-generated ones are fine to launch with;
      swap in real logo files when the client has them
- [ ] **Business type** — confirm the preset's schema.org type fits the client
- [ ] **No sample copy left** — every `content` field in `site-config.ts` filled in
- [ ] **Real page copy** — title tags and meta descriptions are only as good as
      the content behind them; review before launch, not after
- [ ] **Alt text on every image** — template can draft it, but review for accuracy
- [ ] **Google Search Console** — verify domain, submit sitemap
- [ ] **Google Business Profile** — link to the site, confirm NAP matches exactly
- [ ] **GA4 property** — create it, drop the measurement ID into `.env.local`
      (and Vercel env vars), confirm `generate_lead` events are firing
- [ ] **Social profile links** — fill in `site-config.ts` once real accounts exist
- [ ] **Initial backlinks/citations** — industry directories, Yelp, etc. (marketing
      task, not something the codebase can do)
- [ ] **Post-launch page speed check** — run Lighthouse/PageSpeed Insights once
      real images/content are in place (placeholder content skews the numbers)
