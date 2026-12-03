# New client site: the workflow

The same steps for every Evergreen build. Most client sites only touch
**two files**: `website/lib/site-config.ts` (business info + content) and
`website/lib/brand.ts` (look, plus `lib/fonts.ts` if the font changes).
Everything else reads from those.

```
 1. Create repo         "Use this template" on GitHub (don't fork)
 2. Pick the type       site-config.ts → businessType
 3. Business info       site-config.ts → name, phone, hours, area, socials
 4. Brand               brand.ts → colors, radius, logo, hero photo; fonts.ts → fonts
 5. Content             site-config.ts → content, gallery, reviews, booking
 6. Photos              public/images/ → referenced from site-config/brand
 7. Deploy              Vercel → import repo, Root Directory = website
 8. Env vars            Vercel → GA4 ID, Resend key, contact email, domain
 9. Launch check        docs/SEO-CHECKLIST.md + test the form for real
10. Go live             connect domain, set NEXT_PUBLIC_SITE_URL, Search Console
```

## 1. Create the repo
On the template repo page, click **Use this template → Create a new
repository**. Name it after the client (e.g. `tatas-mexican-restaurant`).
Then: `cd website && npm install && npm run dev` → http://localhost:3000

## 2. Pick the business type
`businessType` in `site-config.ts` sets the homepage sections, button
wording, sample services/FAQs, and the Google business category
(schema.org type). Options and what each includes:

| Key | Google type | Homepage sections |
|---|---|---|
| `general` | LocalBusiness | services, reviews, faq, about, contact |
| `coffee-shop` | CafeOrCoffeeShop | menu, gallery, reviews, faq, map, contact |
| `hair-salon` | HairSalon | services, booking, gallery, reviews, faq, about, map, contact |
| `trades` | HomeAndConstructionBusiness | services, before/after, reviews, faq, about, map, contact |
| `auto-detailing` | AutoWash | packages, before/after, booking, reviews, faq, map, contact |
| `church-nonprofit` | Church | ministries, about, gallery, faq, map, contact |
| `boutique` | Store | collection, gallery, reviews, faq, map, contact |
| `restaurant` | Restaurant | menu, gallery, reviews, faq, map, contact |
| `game-hobby` | HobbyShop | store, gallery, reviews, faq, map, contact |
| `portfolio` | Person | work, about, contact |
| `artist-photographer` | Person | gallery, commissions, about, contact |

Each preset also lists `suggestedPages` for when the client outgrows one page.

## 3. Business info
Fill in everything at the top of `site-config.ts`. Replace the fake
`(555) 555-0123` phone. Hours use 24h times. Business name, phone and
address must match the Google Business Profile **exactly**.
Set `clientSlug` (e.g. `tatas-mexican`) for the Evergreen footer credit tracking.

## 4. Brand
In `brand.ts`: light + dark colors (or `dark: null` for one look),
`radius`, `logo`, `heroImage`. Fonts are in `fonts.ts`. The browser-tab icon and the
share image are generated from the business name + accent color
automatically. Replace them with real files when the client has a logo.

## 5. Content
Everything under `content` in `site-config.ts` falls back to the preset's
**sample** copy until you fill it in: `hero`, `cta`, `services`, `faqs`,
`about`, `sections` (reorder/remove). Also `reviews` (real Google reviews,
with permission), `gallery`, `beforeAfter`, `bookingUrl`, `mapQuery`.

## 6. Photos
Put images in `website/public/images/` and reference them as
`/images/name.jpg`. Use real photos, compressed (under ~300 KB each), with
alt text that describes the photo.

## 7. Deploy
vercel.com/new → import the repo → **Root Directory: `website`** → Deploy.

## 8. Environment variables (Vercel → Settings → Environment Variables)
See `website/.env.example`. For the contact form: create a free
resend.com account, verify the client's domain, then set
`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
`CONTACT_WEBHOOK_URL` optionally sends each lead to Grove/Zapier too.
Redeploy after changing env vars.

## 9. Launch check
Set `clientSlug` first (this switches the check to strict). Run
`npm run build && npm run launch-check`, fix anything marked ✕, and walk
`docs/SEO-CHECKLIST.md`. Every PR also runs it plus Lighthouse on GitHub.
Integrations (Juniper, Grove, Helcim): `docs/INTEGRATIONS.md`.
Analytics + monthly report setup: `docs/MONTHLY-REPORT.md`. Submit the contact form yourself and confirm
the email arrives. Run the Evergreen free site check on the live URL.

## 10. Go live
Connect the domain in Vercel, set `NEXT_PUBLIC_SITE_URL`, redeploy,
then verify in Google Search Console and submit `/sitemap.xml`.
