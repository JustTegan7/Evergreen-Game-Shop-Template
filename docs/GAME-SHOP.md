# Evergreen Game Shop Template

Built from the Evergreen Digital Website Template + the game shop playbook
(`docs/GAME-SHOP-PLAYBOOK.md`). All three tiers are in the code; you turn
features on per client by filling in config and links.

```
PUBLIC SITE                              OWNER ADMIN  (/admin, password)
Home: next events + seats left,          Dashboard: RSVPs, check-ins, inbox,
  fair drops, games, buylist + party       email list, members, open drops
  teasers, reviews, FAQ, map             Events: add (weekly copies), edit,
Events: list + calendar, filter by         RSVP list, check-in
  game, RSVP, seats left, add-to-cal     Fair drops: open, see entries, draw
Preorders: deposits + fair drops +       Inbox: buylist, parties, preorders,
  release policy                           membership questions
Shop: links their existing store         Members: who gets drop priority
Sell to Us: cash vs credit, buylist      Email list: CSV download
Book the Space: packages + request
Membership: tiers + checkout links       AUTOMATIC
New Players · Gift Cards · Play Space    Weekly "this week at the shop" email
Visit · Accessibility statement          Confirmation emails (RSVP, drops)
Sticky mobile bar: Events · Directions   Lead tracking on every action
```

## Which tier gets what

| Feature | Base | Growth | Pro | Where |
|---|:-:|:-:|:-:|---|
| Events + RSVP + seats left | ✓ | ✓ | ✓ | `/admin/events` |
| New Players page, gift card link, email signup | ✓ | ✓ | ✓ | `shop-config.ts` |
| Book the Space | | ✓ | ✓ | `shopConfig.space` |
| Preorders with deposits | | ✓ | ✓ | `shopConfig.preorders` (deposit links) |
| Buylist form | | ✓ | ✓ | `shopConfig.buylist` |
| Fair-drop raffle | | | ✓ | `/admin/drops` |
| Memberships | | | ✓ | `shopConfig.membership` + `/admin/members` |
| Weekly auto events email | | | ✓ | `CRON_SECRET` + Resend |
| Inventory/store integration | | | ✓ | `shopConfig.store` |

To hold a feature back for a lower tier, remove its page link from
`lib/nav.ts` and its teaser from `app/page.tsx`.

## Setting up a new game shop client

Follow `docs/NEW-CLIENT-WORKFLOW.md`, plus these game-shop steps:

1. **Discovery meeting.** Ask the 8 questions in the playbook (Part 2). Collect:
   weekly event schedule, fees, prizes, buylist cash % and credit %, games
   carried, play space rules, party packages, membership idea, 15+ real
   photos (a packed event night is the best hero photo).
2. **`lib/site-config.ts`**: name, phone, **street address**, hours
   (include late event nights in `hoursNote`), reviews, `clientSlug`.
3. **`lib/shop-config.ts`**: games, links (Discord, gift cards, store),
   buylist, space packages, preorders, membership tiers, play space rules,
   time zone.
4. **`lib/brand.ts`**: the shop's colors. Dark looks great for TCG shops.
5. **Vercel**:
   - Storage → add **Neon** (free). This sets `DATABASE_URL`.
   - Environment variables: `ADMIN_PASSWORD` (give to the owner),
     `CRON_SECRET` (any long random string), `RESEND_API_KEY`,
     `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
   - Redeploy.
6. **Add the real events** at `/admin/events`. Use "Create weekly copies"
   for recurring nights (e.g. 8 for two months of Friday Night Magic).
   Sample events disappear as soon as one real event exists.
7. **Payment links** (deposits, memberships, gift cards): create them in
   the shop's own Helcim / Square / Stripe account and paste the URLs into
   `shop-config.ts`. Card data never touches the site.
8. Run `npm run build && npm run launch-check` (strict once `clientSlug` is
   set). It flags sample events and missing links too.
9. Launch day: Google Search Console **and Bing Webmaster Tools** (ChatGPT
   search uses Bing), update GBP/Yelp/Facebook/Apple links.

## The owner's weekly routine (teach this at handoff)

```
Monday    Weekly email goes out automatically (events for the next 7 days)
Anytime   /admin/inbox: answer buylist, party and preorder requests
Event     /admin/events → the event → "Check in" each player who shows
night     (check-ins decide who counts as a regular for fair drops)
Release   /admin/drops → open a drop → "Draw winners" when entries close
week      (winners are emailed automatically)
New       /admin/members → add them after they pay via the membership link
member
Monthly   /admin dashboard numbers go in the client report
```

## How fair drops pick winners
1. Members (active in `/admin/members`) first,
2. then regulars: 3+ checked-in events in 90 days (`shopConfig.drops`),
3. then everyone else. Random order within each group.
One entry per email (case-insensitive). Redrawing is allowed.

## Data and privacy
- Data lives in the client's Neon database: events, RSVPs (name, email),
  drop entries (name, email, phone), inbox requests, email list, members.
- The weekly email has a one-click unsubscribe link (signed, so nobody can
  unsubscribe someone else).
- `/admin` is hidden from Google (`robots.txt` + `noindex`).

## Without a database
The site still works before Neon is connected: sample events show (marked
"Sample"), RSVP and drop forms explain they aren't switched on yet, and the
buylist/party/preorder forms deliver by email if Resend is set up.

## Local testing (developers)
`DATABASE_URL=pglite:./.pglite npm run dev` runs a real Postgres in-process
(no Neon account needed). Tables are created automatically.

## Lead tracking (for the monthly report)
Same `generate_lead` event as the base template, with game shop types:
`rsvp`, `drop_entry`, `buylist`, `space`, `preorder`, `membership`,
`signup`, `store`, plus `call`, `directions`, `payment`.
KPIs from the playbook map to: RSVPs/week + check-ins (dashboard), party
requests (`space`), deposit clicks (`preorder`), buylist requests,
new subscribers, active members, gift card clicks (`payment`).
