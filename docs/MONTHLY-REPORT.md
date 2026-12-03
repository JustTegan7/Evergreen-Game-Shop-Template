# Monthly report data

Every Evergreen site tracks leads the **same way**, so the monthly
Growth/Elite report is built the same way for every client.

## What's tracked (automatically)
One GA4 event, `generate_lead`, with three parameters:

| Parameter | Values | Example |
|---|---|---|
| `lead_type` | `call` `form` `booking` `email` `directions` `payment` (game shop adds `rsvp` `drop_entry` `buylist` `space` `preorder` `membership` `signup` `store`) | `call` |
| `lead_source` | which button or link | `header_call`, `footer_call`, `contact_form`, `booking_section`, `map_directions`, `footer_email`, `footer_pay` |
| `site_id` | `clientSlug` from site-config | `tatas-mexican` |

Any `tel:` or `mailto:` link anywhere on the site is tracked too, even
ones typed into page copy (`lead_source` = `call_link` / `email_link`).

## One-time GA4 setup per client (10 minutes)
1. Create the client's GA4 property and web stream; copy the `G-` ID.
2. Vercel → Settings → Environment Variables:
   `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`, then redeploy.
3. GA4 → Admin → Events: mark `generate_lead` as a **key event**.
4. GA4 → Admin → Custom definitions → Create custom dimensions
   (scope: Event): `lead_type`, `lead_source`.
5. Click the site's call button on your phone, then check
   GA4 → Reports → Realtime for `generate_lead`.
6. Link Google Search Console to the GA4 property (Admin → Product links).

## The monthly report (same every month, every client)

```markdown
# {Business} website report: {Month Year}

## Headline
{1 sentence: leads up/down vs last month, and the main reason}

## Leads: {total} ({+/-}% vs last month)
| Type | This month | Last month |
|---|---|---|
| Calls | | |
| Form messages | | |
| Bookings | | |
| Directions | | |
| Emails | | |
| Payments | | |

## Visitors: {users} ({+/-}%)
- Top sources: {Google search %, Direct %, Social %, Maps %}
- Top pages: {page, page, page}
- Phone vs computer: {mobile %} / {desktop %}

## Google search (Search Console)
- Clicks {n} · Impressions {n} · Average position {n}
- Top searches: {query, query, query}

## What we did this month
- {edits, fixes, new photos, reviews added}

## Next month
- {1 to 3 concrete actions}
```

Where to get each number in GA4: Reports → Engagement → Events →
`generate_lead`, add `lead_type` as a secondary dimension (leads);
Reports → Acquisition → Traffic acquisition (sources);
Reports → Engagement → Pages and screens (pages);
Search Console → Performance (search).
