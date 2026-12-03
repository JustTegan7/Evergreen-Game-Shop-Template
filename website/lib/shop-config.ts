/**
 * GAME SHOP CONFIG: everything specific to a game shop client.
 * (Business basics like name, phone, hours are in site-config.ts; colors in
 * brand.ts.) Every value below is SAMPLE content: replace it with what the
 * owner tells you in the discovery meeting (docs/GAME-SHOP.md).
 *
 * Payment links (deposits, memberships, gift cards) point at the shop's own
 * Helcim, Square or Stripe payment pages, so card details never touch the site.
 */

export const shopConfig = {
  // Shop's time zone: event times are entered and shown in this zone.
  timezone: "America/Los_Angeles",

  // Games the shop carries. `key` is used on events/drops; color is the chip color.
  games: [
    { key: "magic", name: "Magic: The Gathering", color: "#e07a3f" },
    { key: "pokemon", name: "Pokémon TCG", color: "#f2c230" },
    { key: "lorcana", name: "Disney Lorcana", color: "#7c6cf2" },
    { key: "onepiece", name: "One Piece Card Game", color: "#e5484d" },
    { key: "swu", name: "Star Wars: Unlimited", color: "#3b82f6" },
    { key: "warhammer", name: "Warhammer", color: "#94a3b8" },
    { key: "dnd", name: "D&D / RPGs", color: "#c2414b" },
    { key: "board", name: "Board games", color: "#22a06b" },
    { key: "video", name: "Video games", color: "#14b8a6" },
    { key: "other", name: "Other", color: "#a1a1aa" },
  ],

  // Links
  discordUrl: "", // e.g. "https://discord.gg/abc123"
  giftCardUrl: "", // the shop's gift card page (Square, Helcim, Shopify...)
  store: {
    // Their existing online store. We link to it, we don't rebuild it.
    url: "", // e.g. TCGplayer Pro, BinderPOS/Shopify, Square Online
    provider: "", // shown as "Powered by ___" (optional)
    localPickup: true,
    categories: ["Singles", "Sealed product", "Used video games", "Accessories"],
  },

  // Events shown until the owner adds real ones in /admin (or when no
  // database is connected). Marked as samples on the page; RSVP disabled.
  sampleEvents: [
    { title: "Friday Night Magic: Draft", game: "magic", weekday: 5, time: "19:00", fee: "$15", capacity: 24, format: "Booster draft", beginner: false },
    { title: "Pokémon League", game: "pokemon", weekday: 6, time: "12:00", fee: "Free", capacity: 32, format: "Standard, all ages", beginner: true },
    { title: "Lorcana Learn-to-Play", game: "lorcana", weekday: 3, time: "18:00", fee: "Free", capacity: 12, format: "Loaner decks provided", beginner: true },
    { title: "One Piece Weekly", game: "onepiece", weekday: 4, time: "18:30", fee: "$5", capacity: 16, format: "Swiss, 3 rounds", beginner: false },
  ],

  // Fair drops (raffles for hot releases). Members and regulars get priority.
  drops: {
    regularMinEvents: 3, // checked-in events in the window to count as a "regular"
    regularWindowDays: 90,
    policy: [
      "One entry per person. Duplicate entries are removed.",
      "Members are drawn first, then regulars (3+ events in the last 90 days), then everyone else.",
      "Winners get an email and have 48 hours to pick up and pay.",
      "Limits are per customer and stated on each drop.",
    ],
  },

  // Preorders. depositUrl = payment link for the deposit (Helcim/Square/Stripe).
  preorders: [
    { title: "Next Magic set: Collector Booster Box", game: "magic", releaseDate: "2027-02-06", price: "$249.99", deposit: "$50", depositUrl: "", deadline: "2027-01-20" },
    { title: "Next Pokémon set: Elite Trainer Box", game: "pokemon", releaseDate: "2027-01-30", price: "$49.99", deposit: "$10", depositUrl: "", deadline: "2027-01-16" },
  ],

  // Buylist (Sell to Us)
  buylist: {
    cashPercent: 50, // % of market price paid in cash
    creditPercent: 65, // % paid in store credit
    buys: ["Magic singles", "Pokémon singles", "Sealed product", "Video games + consoles", "Board games (complete)"],
    steps: [
      "Tell us what you have with the form below, or just bring it in.",
      "We check condition and look up today's market price.",
      "Pick cash or store credit. Credit pays more.",
    ],
    featured: [
      { name: "Sample card A (NM)", cash: "$40", credit: "$52" },
      { name: "Sample card B (NM)", cash: "$12", credit: "$16" },
      { name: "Sample sealed box", cash: "$70", credit: "$90" },
    ],
  },

  // Book the Space (parties, D&D tables, private events)
  space: {
    packages: [
      { name: "Birthday party", price: "From $199", duration: "2 hours", includes: ["Private table area for up to 12", "Learn-to-play host", "Starter deck for the birthday kid"] },
      { name: "D&D campaign table", price: "$120 / session", duration: "4 hours", includes: ["Reserved table + DM screen", "Dice and minis to borrow", "Same table every week"] },
      { name: "Private tournament or team night", price: "From $350", duration: "3 to 4 hours", includes: ["Whole play space", "Tournament organizer", "Prize support options"] },
    ],
  },

  // Membership tiers. checkoutUrl = recurring payment link.
  membership: {
    tiers: [
      { name: "Player", price: "$12/mo", perks: ["Free entry to one weekly event", "10% off singles", "Release alerts first"], checkoutUrl: "" },
      { name: "Champion", price: "$29/mo", perks: ["Everything in Player", "Top priority in fair drops", "4 hours of table time a month", "Members-only events"], checkoutUrl: "" },
    ],
  },

  // Play space + new players
  playSpace: {
    tables: 12,
    openPlay: "Open play whenever we're open. Event nights get priority.",
    tableFee: "Free with any purchase, otherwise $5 per person per day",
    rules: ["Be kind. Everyone was new once.", "Clean up your table.", "Outside food is fine, no outside drinks.", "Ask before touching someone else's cards or minis."],
  },
  newPlayers: {
    steps: [
      { title: "Come to a learn-to-play night", text: "Free, no experience needed, and we lend you a deck." },
      { title: "Try a beginner-friendly event", text: "Look for the Beginner friendly tag on the events page." },
      { title: "Build your first deck with us", text: "Staff help you pick a starter that fits your budget." },
    ],
  },

  // Weekly "this week at the shop" email (needs DATABASE_URL + RESEND_API_KEY + CRON_SECRET).
  weeklyEmail: { enabled: true },
};

export type ShopConfig = typeof shopConfig;

export function gameInfo(key: string) {
  return shopConfig.games.find((g) => g.key === key) ?? shopConfig.games[shopConfig.games.length - 1];
}
