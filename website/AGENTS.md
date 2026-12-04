<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Game shop template

- Read `docs/GAME-SHOP.md` first. Shop-specific content lives in
  `lib/shop-config.ts`; data (events, RSVPs, drops, inbox, subscribers,
  members) in Neon via `lib/db.ts` + `lib/shop-data.ts`.
- Always use parameterized queries (`query(text, [params])`), never string
  concatenation with user input.
- Admin server actions must call `requireAdmin()` first.
- Local DB: `DATABASE_URL=pglite:./.pglite`.

## Evergreen Digital build conventions

- Follow `docs/NEW-CLIENT-WORKFLOW.md`. Client builds should mostly be edits
  to `lib/site-config.ts` (business info, `businessType`, `content`) and
  `lib/brand.ts` (colors, radius, logo) + `lib/fonts.ts`. Override preset copy via
  `siteConfig.content`; never edit `lib/presets/` for a single client.
- Fill in `lib/site-config.ts` FIRST for any new client build — metadata, JSON-LD,
  and the footer all read from it. Don't hardcode business name/contact info
  in individual components.
- Compose pages from `components/sections/Section` and `components/sections/Hero`
  rather than one-off markup, so section spacing/heading structure stays
  consistent across every client site.
- Use `components/ui/Button` / `ButtonLink` and `components/ui/Card` instead of
  raw `<button>`/`<div>` styling — keeps every site on the same design tokens
  defined in `app/globals.css`.
- Any lead-generating action (contact form submit, booking click, phone/email
  click) should fire the GA4 `generate_lead` event so conversion tracking is
  consistent across builds. For links, use a plain
  `<a data-lead="source_name" data-lead-type="call|form|booking|email|directions|payment">`
  (handled by the click script in `app/layout.tsx`, zero client JS; tel: and
  mailto: links are tracked automatically). Call `trackLead(source, type)`
  from `lib/analytics.ts` only inside components that are already
  client-side (e.g. ContactForm). Never invent new event names; see
  `docs/MONTHLY-REPORT.md`.
- UI is built on Mantine (v9) + Tailwind. Mantine's theme is generated from
  `lib/brand.ts` in `lib/theme.ts` (dark-only brands get a matching dark
  scheme automatically), so never hardcode colors in Mantine props. Reach for
  Mantine components (Accordion, Drawer, inputs, Badge, SegmentedControl...)
  before hand-rolling interactive UI. Tailwind classes override Mantine styles
  (CSS layer order in `app/globals.css`). In server components use flat
  exports (`AccordionItem`), not `Accordion.Item`.
- Follow `docs/UI-POLISH.md` for motion and mobile: add `press` to tappable
  things, only animate transform/opacity, never disable zoom.
- Run `npm run build && npm run launch-check` before calling a client build done.
- This template intentionally ships with NO database layer — most Evergreen
  client sites are static marketing sites. If a client genuinely needs one
  (bookings, accounts, inventory), add Prisma + Postgres back in deliberately
  rather than assuming it belongs by default; see `docs/BUILD-NOTES.md`.
- Before considering a client build "SEO-ready," walk `docs/SEO-CHECKLIST.md`
  and flag anything that needs a human (Karl/Tegan) to finish.
