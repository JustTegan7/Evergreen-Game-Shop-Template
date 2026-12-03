# Evergreen Game Shop Template

Evergreen Digital's template for game, card and hobby shops: events with
RSVP and seats left, preorders and fair drops, buylist, Book the Space,
memberships, and an owner admin. **Start with [`docs/GAME-SHOP.md`](docs/GAME-SHOP.md).**

Built on the Evergreen Digital Website Template (everything below still
applies). To pull future base upgrades:
`git remote add base https://github.com/JustTegan7/Evergreen-Digital-Website-Template && git fetch base && git merge base/main`

---

# Base: Evergreen Digital Website Template

The shared starting point for every Evergreen Digital client site. Next.js
16 (App Router) + React 19 + TypeScript + Tailwind 4. No database by
default — see [`docs/BUILD-NOTES.md`](docs/BUILD-NOTES.md) if a client
build genuinely needs one.

## Starting a new client build

Follow [`docs/NEW-CLIENT-WORKFLOW.md`](docs/NEW-CLIENT-WORKFLOW.md). Short version:
most client builds only edit two files:

- [`lib/site-config.ts`](website/lib/site-config.ts): business type, info,
  hours, reviews, page content, photos, booking link
- [`lib/brand.ts`](website/lib/brand.ts) (+ `lib/fonts.ts`): colors, corner radius, fonts,
  logo, hero photo

Before launch, walk [`docs/SEO-CHECKLIST.md`](docs/SEO-CHECKLIST.md).

## What's in the base

- `app/` routes, root layout (brand CSS + metadata + JSON-LD + GA4),
  `api/contact` (lead delivery), auto share image + tab icon, robots,
  sitemap, 404, privacy/terms placeholders
- `lib/presets/` 11 business-type starters (sections, wording, sample
  content, Google business category)
- `components/sections/` Hero, Services (with prices), Gallery,
  Before/After slider, Reviews, Booking, FAQ (+ FAQ markup), About,
  Map/Service area, Section wrapper
- `components/layout/` Header (logo, call button, no-JS mobile menu),
  Footer (contact, hours, Evergreen credit)
- `components/ContactForm.tsx` validation, honeypot, GA4 lead event
- `lib/leads.ts` email via Resend and/or webhook (Grove, Zapier)
- `lib/integrations.ts` Juniper booking, Grove CRM leads, Helcim payments
  (switches in site-config, see `docs/INTEGRATIONS.md`)
- `scripts/launch-check.mjs` + `lighthouserc.json` pre-launch checks
- `.github/workflows/ci.yml` lint, types, build, launch check and
  Lighthouse on every PR
- Docs: `NEW-CLIENT-WORKFLOW`, `INTEGRATIONS`, `MONTHLY-REPORT`,
  `UI-POLISH`, `SEO-CHECKLIST`
- `AGENTS.md` build conventions for Claude/any coding agent

## Deploying

Deploys on Vercel (auto-deploy on push to `main`). Security headers are set
in `next.config.ts` so they apply locally too, not just on Vercel.

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
