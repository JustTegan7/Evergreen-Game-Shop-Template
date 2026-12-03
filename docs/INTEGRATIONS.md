# Integrations: Juniper, Grove, Helcim

Each one is a switch in `website/lib/site-config.ts` → `integrations`.
Growth and Elite plans include Juniper or Grove; Helcim POS/payments are
Growth and Elite only.

```
                 ┌────────────── client website ──────────────┐
 visitor ──────► │ Book now ─────────► Juniper booking page    │
                 │ Contact form ─────► /api/contact ──► email   │
                 │                                 ├──► Grove   │
                 │                                 └──► webhook │
                 │ Pay online ───────► Helcim payment page      │
                 └─────────────────────────────────────────────┘
```

## Juniper (booking)
```ts
juniper: { enabled: true, bookingUrl: "https://<client's Juniper booking page>", embed: false },
```
- Every booking button (hero, booking section) opens the Juniper page.
- A booking section is added to the homepage automatically if the preset
  didn't have one.
- `embed: true` also shows the booking page inside the site (Juniper's
  booking page must allow being framed by the client's domain).
- Clicks are tracked as `lead_type: booking`.

## Grove (CRM)
```ts
grove: { enabled: true },
```
Vercel env vars: `GROVE_WEBHOOK_URL`, `GROVE_API_KEY`.
Every contact form submission is POSTed to Grove (in addition to email):

```json
POST {GROVE_WEBHOOK_URL}
Authorization: Bearer {GROVE_API_KEY}
Content-Type: application/json

{
  "type": "lead.created",
  "site": "tatas-mexican",
  "business": "Tata's Mexican Restaurant",
  "submittedAt": "2026-12-03T17:28:01.217Z",
  "lead": {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "425-555-0100",
    "interest": "Catering",
    "message": "Need food for 40 people",
    "source": "website_contact_form",
    "page": "/"
  }
}
```
**Grove needs to build this endpoint** to accept that payload (any 2xx =
success). Until it exists, leave Grove off; email delivery still works.
If Grove is down, the lead still goes out by email, and the failure is
logged in Vercel.

## Helcim (online payments)
```ts
helcim: { enabled: true, paymentUrl: "https://<client's Helcim payment page>", label: "Pay online" },
```
- Adds a "Pay online" link in the footer and a Payments section.
- Uses Helcim's hosted payment page / invoice link, so card details never
  touch the website (no PCI scope for us).
- Clicks are tracked as `lead_type: payment`.
- In-person card readers/terminals are set up in Helcim itself, not here.
  A full online store is the separate storefront template.
