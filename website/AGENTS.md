<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Evergreen Digital build conventions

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
  click) should call `trackLead()` from `lib/analytics.ts` so GA4 conversion
  tracking is consistent across builds.
- This template intentionally ships with NO database layer — most Evergreen
  client sites are static marketing sites. If a client genuinely needs one
  (bookings, accounts, inventory), add Prisma + Postgres back in deliberately
  rather than assuming it belongs by default; see `docs/BUILD-NOTES.md`.
- Before considering a client build "SEO-ready," walk `docs/SEO-CHECKLIST.md`
  and flag anything that needs a human (Karl/Tegan) to finish.
