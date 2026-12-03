# Evergreen Game Shop Website Playbook
Part of the Evergreen Digital Website Template system | Dec 2026

---

## 0. The one-sentence standard

> An Evergreen site is **amazing** when a stranger on a phone can find the business, trust it, and take the ONE action that makes the owner money (RSVP, call, book) in under 10 seconds, and the owner can see proof that it happened.

Everything below is in service of that. Pretty is required, but pretty is not the job.

```
  FOUND ─────────► TRUSTED ─────────► ACTION ─────────► PROVEN
  Google/Maps      reviews, photos,    RSVP / Call /     tracking +
  AI search        real people,        Book / Shop       monthly report
  fast load        prices, license                       to the client
```

If a site fails any of those 4 stages, it is leaking money. Your template should make it hard to fail any of them.

---

---

## 1. Evergreen Core (every site, no exceptions)

### 1a. Speed (the multiplier on everything else)
- **Target:** LCP under 2.5s on real mobile (Google's "good" line), under 1.8s is your brag number. CLS under 0.1, INP under 200ms.
- **Why it matters:** an analysis of ~92,000 small business sites found 71% fail at least one Core Web Vitals check on mobile, and the median homepage takes 4.1s to show its main content. That's your competitive edge: most of your prospects' current sites are slow.
- **Stack tells:** in that same dataset, static sites (Astro/11ty/Hugo) had a median LCP of 1.4s and Next.js static builds 1.7s, while WordPress with 3+ page builders averaged 5.8s. Static-first is the right call for the template.
- Rules: compress + AVIF/WebP hero images, set width/height on every image, lazy load below the fold, self-host fonts (max 2 families), no sliders, no autoplay video above the fold, third-party widgets (reviews, booking, Instagram) load AFTER the page.

### 1b. Mobile-first action bar
- Sticky bottom bar on mobile with the niche's primary action + one secondary (e.g. `Call` + `Directions`, or `Book` + `Call`).
- Every phone number is a `tel:` link. Every address opens maps. (One audit of 25 salon sites found 14 had a phone number you couldn't tap on the homepage. Easy win for you.)

### 1c. Trust layer
- **Reviews on-site.** 97% of consumers read reviews for local businesses, and 47% won't use a business with fewer than 20. Show rating + count near the top, a review strip mid-page.
- Show **recent** reviews (most consumers only trust recent ones). Auto-pull from Google, do not hardcode.
- Real photos of the real place and people. Zero stock photos of "smiling contractor" or "model with perfect hair."

### 1d. Local SEO foundation
- NAP (Name, Address, Phone) identical on site, Google Business Profile, Yelp, Facebook, Apple, Bing.
- One page per service (Whitespark's 2026 survey ranks a dedicated page per service as the top local organic factor, and a top factor for AI search too).
- Schema: `LocalBusiness` (or subtype: `HairSalon`, `Plumber`, `HobbyShop`/`Store`), `Service`, `FAQPage`, `Event` (game shops), `Review` aggregate only if allowed.
- Title tags: `Service + City | Differentiator`, under 60 characters.

### 1e. AI search readiness (new in 2026, most agencies ignore it)
People increasingly ask ChatGPT/Gemini "best game store near me." What gets a local business named:
- **Be in Bing.** ChatGPT search leans on Bing's index. Submit every client site to **Bing Webmaster Tools** at launch (Google Search Console too).
- **Answer-first content.** Each page answers a real customer question in its first paragraph ("Do you buy Pokémon cards?" "Do you do emergency calls on weekends?" "How much is balayage?").
- **FAQ sections with FAQPage schema** on every service page.
- **Consistent identity everywhere** (GBP, Yelp, directories). In BrightLocal's 2026 study of ~200,000 local AI searches, business websites made up 42% of citations, Google Business Profile about 29%, and Yelp about 10%. The website is the #1 source, so it needs to be clear and factual.
- **Freshness.** Sites updated regularly stay visible. This is a built-in argument for your subscription model.

### 1f. Accessibility (legal protection for your clients)
- ADA website lawsuits keep climbing: UsableNet counted 5,114 in 2025 and projects about 6,200 for 2026, with no small-business exemption. Most target e-commerce (relevant for game shop stores).
- Build to **WCAG 2.1 AA** (2.2 AA ideally): color contrast, alt text on every image, keyboard navigable menus, labeled form fields, visible focus states, no text baked into images.
- **Do not use accessibility overlay widgets.** About 1 in 4 website lawsuits in 2025 named a site that already had one. Build it right instead.
- Sell this: "Accessibility-built by default" is a real differentiator and a reason to pick Evergreen over a $10 Wix plan.

### 1g. Measurement (how the client knows you're worth it)
- GA4 (or Plausible) with events on: calls clicked, directions clicked, form submits, booking clicks, RSVP clicks, buylist submits.
- Optional call tracking number (trades especially).
- **Monthly 1-page report** to each client: visits, actions taken, top pages, new reviews. This is your retention engine.

### 1h. Core page set
`Home` · `Services/Offerings` · `About` · `Reviews` · `FAQ` · `Contact/Visit` · `Privacy` · `Accessibility statement` + niche pages below.

---

---

## 2. GAME SHOP module

### What success means
The site's job: **turn browsers into regulars.** Get them to an event, get them in the door, then sell to them for years. Events drive product sales (prereleases sell sealed product, leagues move older stock).

### Primary actions (in order)
1. RSVP to an event
2. Visit the store
3. Shop / check stock online
4. Sell or trade cards (buylist)

### What the best game shop sites do (patterns from real LGS sites)
- **Events as a first-class feature, not a PDF.** Good examples list every event with date, time, fee, duration, recurrence ("every Friday through June"), and **seats left** ("Registration Available, 24 left"). Seats-left creates urgency and gives the owner a headcount.
- **Buylist on the homepage.** Top MTG stores feature a "Featured Buylist" with cash vs store credit prices right on the homepage. Store credit at a higher rate keeps money in the shop.
- **Clear category nav by game**: Magic, Pokémon, Lorcana, One Piece, Star Wars Unlimited, Riftbound, Warhammer, D&D/RPG, board games, dice/accessories.
- **"Local pickup" checkout** for online orders, so the website drives foot traffic instead of shipping.
- **Welcoming tone.** The strongest About copy says the shop is for all skill levels and built on fair pricing. New/casual players are scared of competitive stores; the site should calm that.

### Pages
| Page | Must contain |
|---|---|
| Home | Next 3 events w/ RSVP, games we carry, buylist teaser, reviews, Discord CTA, hours |
| Events | Calendar + list view, filter by game, color/icon per game, fee, format, prizes, seats left, "beginner friendly" tag, add-to-calendar, RSVP |
| Event detail (each) | Schema `Event`, what to bring, deck rental/loaner decks, prize support |
| New Players | "Never played? Start here," learn-to-play nights, loaner decks, what to expect |
| Shop / Singles | Embedded or linked inventory (see integrations), local pickup |
| Sell to Us (Buylist) | How it works, cash vs credit %, what they buy, submit online or drop off |
| Play Space | Tables, open play hours, table fees, house rules + code of conduct, photos |
| Preorders | Upcoming sets, preorder deadlines |
| Community | Discord, socials, tournament results, store league standings |
| Visit | Hours (incl. late event nights), parking, map |

### Integrations (pick per client, don't rebuild what exists)
- **Inventory/POS:** most shops already run TCGplayer Pro, BinderPOS (Shopify-based, about $100 to $150/mo plus fees; note BinderPOS has paused new signups per a recent review), Shopify, or Square. Your site should **link or embed their existing store**, not replace it. Big value: one branded site that ties events + store + buylist together.
- **Helcim storefront variant** for shops without an online store yet.
- **Events:** your own Event collection (JSON/CMS) with RSVP form, OR embed Wizards EventLink / Eventbrite. Your own version is better branded and gives you data.
- **Discord** widget or invite link.

### Content to collect from the owner
Weekly event schedule, fees, prize structure, buylist rules (cash %, credit %), games carried, play space rules, 15+ real photos (event night packed tables = best hero photo).

### KPIs to report
RSVPs per week, event page views, buylist submissions, "directions" clicks, store link clicks.

### Visual direction
Bold, fun, community. Dark modes work well for TCG shops. Game-specific accent colors. Event-night photos over product shots.

---

---

## 3. Launch checklist (use for every client)

**Before launch**
- [ ] Mobile PageSpeed: LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] Every phone # is tap-to-call, address opens maps
- [ ] Primary CTA visible without scrolling on a phone
- [ ] Sticky mobile action bar works
- [ ] NAP matches Google Business Profile exactly
- [ ] Schema validated (Google Rich Results Test)
- [ ] All images have alt text, contrast passes, keyboard nav works (WAVE / axe check)
- [ ] Forms send to owner instantly (email + SMS)
- [ ] Analytics events firing for every action
- [ ] Real photos only, no placeholder text
- [ ] Privacy policy + accessibility statement
- [ ] 404 page with CTA

**Launch day**
- [ ] Submit to Google Search Console AND Bing Webmaster Tools
- [ ] Update website link on GBP, Yelp, Facebook, Apple Business Connect
- [ ] Ask owner to send review requests to 10 recent happy customers

**Monthly (the subscription value)**
- [ ] Update events / prices / stylists / projects
- [ ] One fresh content update (new project, new event recap, new FAQ)
- [ ] Check speed + broken links
- [ ] Send 1-page results report

---

---

## 4. Sales talking points
- **Game shop:** "Most game stores keep events on Facebook or a whiteboard. Yours get a real calendar with RSVPs and seats-left, so new players find you and you know your headcount."
- **All:** "Built fast, built accessible, built to show up in Google and in AI search, and every month you get a report showing what it did for you."

---

## PART 2: Where game shops bleed money (deep research)

> Goal: walk into a game shop knowing their problems better than most web agencies, and build a site that fixes money problems, not just looks good.

### The honest picture

```
 PRODUCT SALES                 THE ROOM / COMMUNITY
 (thin, can't win on price)    (high margin, can't be shipped)
 ┌──────────────────────┐      ┌──────────────────────────┐
 │ New sealed product   │      │ Event fees, table time   │
 │ New video games      │      │ Private parties, D&D     │
 │ Amazon undercuts     │      │ Memberships              │
 │ Allocation shortages │      │ Buylist / used / singles │
 │ Cash stuck on shelf  │      │ Preorder deposits        │
 └──────────────────────┘      └──────────────────────────┘
   where most shops live         where the money actually is
```

**Website job, restated:** move the owner's revenue from the left box toward the right box.

---

### Problem 1: Margins on product are razor thin
- Gross margins on retail gaming product typically land between 20% and 40%, depending on supplier deals and category.
- After rent, payroll and everything else, specialty game retailers often net only 5 to 15%, and many break even or lose money on product sales alone. One store owner's write-up puts it bluntly: operating costs often exceed gross margin.
- Video game side is worse: new physical games carry structurally thin margins, and digital downloads keep shrinking demand for discs. Used games are the opposite, often cited at 50 to 70% margin.

**What it means for the site:** don't build a site that only pushes new product. Push the high-margin stuff: events, table time, used/singles, trade-ins, parties.

### Problem 2: Cash is trapped on the shelf
- For independent game shops, the single biggest cash drain is usually inventory itself: new expansions, singles, minis, Kickstarter titles customers expect on release day.
- Carrying inventory costs an estimated 20 to 30% of its value per year (business-plan estimate, treat as rough).
- Tight cash means delayed restocks and fewer niche products, which loses customers to online, which tightens cash more. A loop.

**What it means for the site:**
- **Preorders with deposits** = customer money arrives BEFORE the distributor invoice. This is the single best cash-flow tool a website can give a game shop.
- **Online stock visibility** (singles, used games) turns dead shelf stock into sales to people who'd never walk that aisle.
- **Online buylist intake** brings in inventory at the shop's price, on the shop's terms.

### Problem 3: They can't win on price
- One marketing guide sums it up well: online sellers will always undercut a local shop on price, so the return is in what can't be shipped: a room, an open table, and staff who know what to recommend.
- Independent video game stores also face a structural disadvantage: big chains get price protection refunds from publishers when prices drop. Small shops eat the markdown.

**What it means for the site:** the homepage should sell the **experience** (events, community, expertise, the space), not prices. Never lead with "we have Pokémon packs." Lead with "Friday Night Magic, 7pm, 12 seats left."

### Problem 4: Allocation shortages and scalpers (huge right now)
- Pokémon has been the worst. One collector guide says every major Pokémon release since January 2025 sold out at MSRP within hours, and that local game store preorder lists are routinely 5 to 10 times oversubscribed.
- That same source reports local stores receiving only 10 to 15% of the allocation they requested (unverified, but consistent with other reports).
- Owners are fighting back with ticketing systems (pre-register for a chance to buy), per-customer limits (often 1 to 2 ETBs), and even opening product at the register so it can't be resold sealed.
- Allocation varies by set: the Pokémon 30th anniversary run reportedly got 2 to 3 times normal allocation at some stores, so it's not always scarcity.
- Owners get trapped either way: price at MSRP and get swarmed by scalpers, or price at market and get called greedy.

**What it means for the site (big opportunity, very few shop sites do this well):**
- **Fair-drop system:** online raffle/lottery entry for hot releases, 1 entry per verified customer, members or event regulars get priority.
- **Release policy page** stated clearly (limits, who gets priority, how the raffle works). Takes the heat off the owner, the site is the "bad guy."
- **"Regulars first" rule** (players who attended X events get preorder access). This rewards the community and filters out scalpers. It also drives event attendance.

### Problem 5: Tables sit empty most of the week
- Events pack Friday and the weekend. Tuesday afternoon, the play space (that the shop pays rent on) earns $0.
- Revenue models from gaming lounges and cafes show what the space can earn:
  - Private parties and corporate events: roughly $500 to $5,000 per event depending on length, food and exclusivity.
  - Ticketed D&D nights: roughly $100 to $180 per table.
  - Table/cover fees: typically $5 to $15 per person.
  - (These come from business-plan models for cafes/lounges, not audited store data. Use as ranges in conversation, not promises.)
- One lounge revenue model has private events and memberships each making up about 15% of revenue. That's 30% of revenue a typical game shop isn't collecting at all.

**What it means for the site:** add a **"Book the Space"** page: birthday parties, D&D campaign tables, private tournaments, corporate team nights, with packages and an inquiry or booking form. This is zero-inventory revenue. In my view, this is the #1 thing most game shop sites are missing.

### Problem 6: They don't stay in touch with customers
- One store-marketing writer says game store owners often disregard email lists even though many customers do read them.
- Simple play: start an email list at the register and connect it to the event calendar. One short message can fill a table on a dead Tuesday.
- Gift cards bring cash in up front, and people redeeming them often spend more than the card is worth.

**What it means for the site:**
- Email/SMS signup in the footer, on the events page, and as a perk ("get release + preorder alerts first").
- Auto "this week at the shop" email generated from the events data (an Evergreen upsell later).
- Online gift cards, pushed hard Nov/Dec and for birthdays.

### Problem 7: Memberships and recurring revenue are rare
- Revenue-diversification guidance keeps pointing to the same few things: event fees, concessions, and premium memberships.
- A membership turns a regular into predictable monthly revenue, the same model Evergreen runs on.
- Example tiers to pitch: **Player** ($10 to $15/mo: free weekly event entry, % off singles), **Champion** ($25 to $35/mo: + preorder priority, table time, members-only events).

**What it means for the site:** a membership page with Stripe/Square subscriptions, tied into the preorder priority system above. Membership + fair drops is a sticky combo.

### Problem 8: Small shops think a real website is out of reach
- An older interview with an indie video game shop owner said the cost of building a successful website would cripple a store that size, and Amazon undercuts anyway.
- That's the exact objection Evergreen solves: subscription pricing, no big upfront build, and a site that doesn't try to out-Amazon Amazon. It drives people into the store.

---

### Where I think shops miss the MOST money (ranked)

These rankings are my judgment from the research above (margin × how few shops do it × how much a website helps), not measured data.

| # | Missed money | Why it's big | Site feature that fixes it |
|---|---|---|---|
| 1 | **Empty table time** (parties, D&D tables, private events) | No inventory cost, rent is already paid | "Book the Space" page + packages + booking/inquiry |
| 2 | **Preorder deposits** | Cash arrives before distributor invoice, fixes cash trap | Online preorders w/ deposit, release calendar |
| 3 | **Buylist + used/singles** | Highest product margins in the store | Online buylist intake, singles/used inventory online |
| 4 | **Recurring memberships** | Predictable monthly income | Membership tiers w/ subscriptions |
| 5 | **Fair drops for hot releases** | Keeps product with real customers, drives event attendance, cuts owner drama | Raffle/lottery entry, "regulars first" rule, policy page |
| 6 | **Customer list** (email/SMS) | Free way to fill slow nights and sell preorders | Signup everywhere, weekly events email |
| 7 | **Gift cards** | Cash up front, recipients overspend | Online gift card sales |
| 8 | **New-player funnel** | New players become years of revenue | "Start Here" page, learn-to-play nights, loaner decks |

### Updated game shop sitemap (money-first)

```
Home
├── Events (calendar + RSVP + seats left)
├── Preorders & Releases (deposits, fair-drop entry, release policy)   ← $$
├── Shop (singles, used games, sealed, local pickup)                  ← $$
├── Sell to Us (buylist, cash vs credit)                               ← $$
├── Book the Space (parties, D&D tables, private events)               ← $$$
├── Membership                                                         ← $$
├── New Players Start Here
├── Gift Cards
├── Play Space & Rules
└── Visit (hours, map)
```

### Tiered offer for game shops (how this maps to Evergreen pricing)
- **Base:** Core + events calendar + RSVP + new player page + gift card link + email signup.
- **Growth:** + Book the Space + preorders with deposits + buylist form.
- **Pro:** + fair-drop raffle system + memberships + weekly auto events email + inventory integration.

---

### Discovery questions for the owner meeting
Use these on MuGu, Moon Dragon, Next Level. Their answers tell you which tier to pitch.
1. "What are your slowest days, and what's the play space doing then?"
2. "Do you do birthday parties or private events now? How do people book them?"
3. "How do preorders work right now? Do you take deposits?"
4. "How do you handle hot Pokémon drops? Do scalpers cause problems?"
5. "Do you buy cards or used games? How do people know what you'll pay?"
6. "Do you have a customer email or text list? How often do you use it?"
7. "Where do new customers say they found you?"
8. "If your website could fix one headache, what would it be?"

### KPIs that prove the site made money
- RSVPs/week and event attendance trend
- Space booking inquiries and booked parties
- Preorder deposits collected ($)
- Buylist submissions
- New email/SMS subscribers
- Membership count (MRR)
- Gift card sales

### Sources for Part 2
- NerdBot (FLGS financial reality), Keystone Games (store owner on margins), Crestmont Capital (inventory as biggest cash drain), StartupFinancialProjection and FinancialModelExcel (margin and revenue-stream estimates, business-plan sites, rough numbers)
- A Touch of Business (new physical game margins), Escapist (price protection disadvantage), Nintendo Life (indie shop website cost objection)
- ChaseDex, CardsRealm, TheGamer, CardLines (Pokémon allocation and scalping, 2025 to 2026)
- FinancialModelsLab and StartupFinancialProjection (lounge/cafe revenue mix, party and table fees)
- Best-Marketing-Companies and LloydWrites (game store email lists), Somerville Bank and PartyCenterSoftware (gift card cash flow)

---

## Sources (Core + niche)
- Core Web Vitals study of 91,904 SMB sites (DEV Community, 2026); Deloitte/Google "Milliseconds Make Millions"
- BrightLocal 2026 Local Consumer Review Survey (via Repu, WiserNotify); BrightLocal 2026 local AI search study; Whitespark 2026 Local Search Ranking Factors (via GoGrowLevel)
- Cited.so, PushLeads, LocalRankings: AI search visibility for local businesses
- UsableNet / ThinkCre8tive, PleaseMentionMe: ADA lawsuit data 2025/2026
- Invoca / FoundryCRO, PipelineOn, Garrett Handley, RocketMedia, Ruler Analytics: home services conversion benchmarks
- Hook Agency, Construction Marketing Services, Tigertail, Made For Builders: service area pages and doorway risk
- Zenoti, Boulevard (via Lutily, WaitQ), BookrHub, SimplyBook, Zoca: salon booking and no-show data
- PageDrop, Progression Agency, The Hangline, FlashCloud, SpaSalonWeb: salon website audits and mistakes
- WPN (Wizards), TCGplayer seller blog, DoubleHolo, The Local Game Store, Turn Zero Games, DK's Cards: game shop events, buylists, POS
