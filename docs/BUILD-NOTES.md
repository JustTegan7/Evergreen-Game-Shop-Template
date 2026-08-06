# Build notes — Evergreen Digital Website Template rebuild

This repo is now Evergreen Digital's standard base template — the repo
Karl (or anyone else) starts from every time a new client build kicks off.
This doc explains what changed from the original scaffold and why, so the
reasoning isn't lost the next time someone touches it.

## Removed

- **Prisma + Postgres + Docker** (`prisma/`, `docker-compose.yml`,
  `dockerfile`, `entrypoint.sh`, related deps). The original schema
  (`Game`/`Console`/`Other` models, Pokémon/Nintendo DS seed data) was
  real, in-progress work Karl was building for an actual client — Reloved,
  a game/console resale business — not stray leftover data. This repo was
  mid-transition from that client build into the shared team template when
  we picked it up. **This rebuild finishes that split**: Reloved's
  business-specific data is stripped out so the template is generic again,
  and the actual Reloved build should live on its own (its own repo or
  branch) rather than inside the shared base.
  ⚠️ **Before overwriting the live Evergreen Digital Website Template repo with this
  rebuild, make sure Karl's Reloved work is preserved somewhere** — a
  dedicated repo, or at minimum a tagged branch/commit in this repo's
  history — so it isn't effectively lost. It's still recoverable via git
  history as long as nothing force-pushes over it, but worth doing
  deliberately rather than relying on that.
  Separately, **decision: database is opt-in, not default** for the
  template going forward, since most Evergreen builds so far
  (evergreendigitalco.com, Barclay's Salon) are static marketing sites
  with no data layer. If a client genuinely needs one — bookings,
  accounts, inventory — add Prisma/Postgres back in deliberately for that
  build rather than assuming it belongs by default.
- The Prisma-specific agent skills (`.agents/skills`, `.claude/skills`,
  `.windsurf/skills`, `skills-lock.json`) — no longer relevant without Prisma
  in the base template. If a client build adds the DB layer back, worth
  re-adding the matching skill docs to that project at that point.

## Added

- `lib/site-config.ts`, `lib/seo.ts`, `lib/structured-data.ts`,
  `lib/analytics.ts` — see `README.md` for what each does.
- A small component library (`components/layout`, `components/sections`,
  `components/ui`) so client sites assemble from shared building blocks
  instead of one-off markup each time.
- `app/robots.ts`, `app/sitemap.ts`, `app/not-found.tsx`, placeholder
  `app/privacy` and `app/terms` pages.
- Security headers in `next.config.ts` (mirrors what's already live on
  evergreendigitalco.com's `vercel.json`).
- `.github/workflows/ci.yml` — lint + build validation on PR, mirroring
  the CI already running on the evergreendigitalco.com repo.
- `.env.example`.

## Verified

- `npm install`, `npm run lint`, and `npm run build` were all run against
  this rebuild and pass cleanly (`package-lock.json` was regenerated in
  the process). One caveat: the build environment that produced this
  couldn't reach `fonts.googleapis.com` (sandbox network restriction, not
  a code issue), so the Geist font fetch specifically wasn't exercised —
  confirmed everything else compiles/type-checks/generates all routes
  correctly with fonts stubbed out. Worth one real `npm run build` in an
  environment with normal internet access before trusting it fully, but
  this isn't expected to be an issue.

## Known follow-ups (not done in this pass)

- No components have real client content — `app/page.tsx` is still
  placeholder copy meant to be swapped per build, not a finished design.
- `npm audit` flagged 3 high-severity vulnerabilities in transitive deps
  (from the Next/ESLint toolchain, not anything added here) — worth a
  look before this becomes the default base, but not addressed in this pass.
