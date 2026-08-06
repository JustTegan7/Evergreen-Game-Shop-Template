# Evergreen Digital Website Template

The shared starting point for every Evergreen Digital client site. Next.js
16 (App Router) + React 19 + TypeScript + Tailwind 4. No database by
default — see [`docs/BUILD-NOTES.md`](docs/BUILD-NOTES.md) if a client
build genuinely needs one.

## Starting a new client build

1. **Use this template** on GitHub to create a new repo (don't fork).
2. `cd website && npm install`
3. Fill in [`lib/site-config.ts`](website/lib/site-config.ts) — business
   name, contact info, service area, social links, default SEO copy. This
   file drives the page `<title>`/meta description, the LocalBusiness JSON-LD,
   and the footer.
4. `cp .env.example .env.local` and fill in the GA4 measurement ID once the
   client's GA4 property exists (leave blank until then — analytics calls
   no-op safely without it).
5. `npm run dev` → http://localhost:3000
6. Swap the copy in `app/page.tsx`, add/remove sections built from
   `components/sections/Section`, adjust design tokens in
   `app/globals.css`.
7. Before launch, walk [`docs/SEO-CHECKLIST.md`](docs/SEO-CHECKLIST.md) —
   it separates what's already automated by this template from what needs
   a manual pass.

## What's in the base

- `app/` — routes, root layout (metadata + JSON-LD + GA4 wiring), robots.ts,
  sitemap.ts, custom 404, privacy/terms placeholders
- `components/layout/` — Container, Header/Nav, Footer
- `components/sections/` — Section wrapper, Hero
- `components/ui/` — Button, Card
- `components/ContactForm.tsx` — honeypot spam protection + GA4 lead event
- `lib/site-config.ts` — per-client business info, single source of truth
- `lib/seo.ts` — metadata helpers
- `lib/structured-data.ts` — LocalBusiness JSON-LD builder
- `lib/analytics.ts` — GA4 event helper (`trackLead`)
- `.github/workflows/ci.yml` — lint + build validation on PR
- `AGENTS.md` — build conventions for Claude/any coding agent working in this repo

## Deploying

Deploys on Vercel (auto-deploy on push to `main`). Security headers are set
in `next.config.ts` so they apply locally too, not just on Vercel.

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
