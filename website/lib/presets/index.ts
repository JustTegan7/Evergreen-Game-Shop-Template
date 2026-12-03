import type { Preset } from "./types";

/**
 * Business-type starters. Set siteConfig.businessType to one of these keys
 * and the homepage gets sensible sections, wording, sample services and
 * FAQs for that kind of business, plus the right schema.org type for Google.
 *
 * Everything here is SAMPLE copy: override it per client in
 * site-config.ts (`content`), never by editing this file for one client.
 * The keys match the business-type picker on evergreendigitalco.com.
 */
export const presets = {
  general: {
    label: "General local business",
    schemaType: "LocalBusiness",
    cta: { label: "Get a quote", href: "#contact" },
    hero: {
      eyebrow: "Locally owned",
      headline: "Headline goes here",
      subhead: "One or two sentences on what this business does and who it's for.",
    },
    services: {
      heading: "Services",
      description: "What we offer, with honest starting prices.",
      items: [
        { name: "Service one", description: "Short description of this service.", price: "From $00" },
        { name: "Service two", description: "Short description of this service.", price: "From $00" },
        { name: "Service three", description: "Short description of this service.", price: "From $00" },
      ],
    },
    faqs: [
      { q: "What areas do you serve?", a: "Replace with the cities or neighborhoods this business covers." },
      { q: "How do I get a quote?", a: "Replace with how quotes work: call, form, or on-site visit." },
      { q: "What forms of payment do you accept?", a: "Replace with accepted payment methods." },
    ],
    about: { heading: "Why choose us", body: "Replace with the client's actual story, credentials, and differentiators." },
    sections: ["services", "reviews", "faq", "about", "contact"],
    suggestedPages: ["Home", "Services", "About", "Contact"],
  },

  "coffee-shop": {
    label: "Coffee Shop",
    schemaType: "CafeOrCoffeeShop",
    cta: { label: "See the menu", href: "#services" },
    hero: {
      eyebrow: "Neighborhood coffee",
      headline: "Good coffee, made by people who know your name",
      subhead: "Espresso, pour-overs and fresh pastries every morning. Stop in, or order ahead and skip the line.",
    },
    services: {
      heading: "Menu favorites",
      description: "A few of the drinks and bites regulars come back for.",
      items: [
        { name: "House latte", description: "Double shot, steamed milk, any milk alternative.", price: "$5.25" },
        { name: "Seasonal special", description: "Rotates monthly. Ask what's on.", price: "$6.00" },
        { name: "Fresh pastries", description: "Baked locally every morning.", price: "From $3.50" },
      ],
    },
    faqs: [
      { q: "Can I order ahead?", a: "Yes. Order online and your drink will be ready when you arrive." },
      { q: "Do you have dairy-free options?", a: "Oat, almond and soy milk are always available at no extra charge." },
      { q: "Is there seating and Wi-Fi?", a: "Yes, free Wi-Fi and plenty of seating for working or catching up." },
    ],
    about: { heading: "Our story", body: "Replace with how the shop started, where the beans come from, and what makes it a neighborhood spot." },
    sections: ["services", "gallery", "reviews", "faq", "map", "contact"],
    suggestedPages: ["Home", "Menu", "About", "Hours & Location", "Catering", "Contact"],
  },

  "hair-salon": {
    label: "Hair Salon & Barbershop",
    schemaType: "HairSalon",
    cta: { label: "Book an appointment", href: "#booking" },
    hero: {
      eyebrow: "Salon & barbershop",
      headline: "Look sharp, feel like yourself",
      subhead: "Cuts, color and styling from stylists who listen first. Book online in under a minute.",
    },
    services: {
      heading: "Services & pricing",
      description: "Starting prices. Your stylist confirms the final price before they start.",
      items: [
        { name: "Haircut", description: "Consultation, wash, cut and style.", price: "From $45" },
        { name: "Color", description: "Single process, highlights or balayage.", price: "From $95" },
        { name: "Beard trim", description: "Shape-up with a hot towel finish.", price: "From $25" },
      ],
    },
    faqs: [
      { q: "Do you take walk-ins?", a: "When a chair is open, yes. Booking online guarantees your time." },
      { q: "What's your cancellation policy?", a: "Please give 24 hours' notice so we can offer the spot to someone else." },
      { q: "Can I request a specific stylist?", a: "Absolutely. Pick your stylist when you book online." },
    ],
    about: { heading: "Meet the team", body: "Replace with the salon's story and a short intro for each stylist." },
    sections: ["services", "booking", "gallery", "reviews", "faq", "about", "map", "contact"],
    suggestedPages: ["Home", "Services & Pricing", "Team", "Gallery", "Book Online", "Contact"],
  },

  trades: {
    label: "Trades & Home Services",
    schemaType: "HomeAndConstructionBusiness",
    cta: { label: "Get a free estimate", href: "#contact" },
    hero: {
      eyebrow: "Licensed & insured",
      headline: "Done right the first time, on time",
      subhead: "Repairs, installs and upgrades for homes and businesses. Upfront pricing, clean job sites, and work we stand behind.",
    },
    services: {
      heading: "What we do",
      description: "Every job starts with a free, no-pressure estimate.",
      items: [
        { name: "Repairs", description: "Fast fixes for the problems that can't wait." },
        { name: "Installations", description: "New equipment installed to code, with warranty." },
        { name: "Maintenance plans", description: "Scheduled checkups that prevent expensive surprises." },
      ],
    },
    faqs: [
      { q: "Are you licensed and insured?", a: "Yes. Replace with the license number and insurance details." },
      { q: "Do you offer emergency service?", a: "Replace with emergency hours and how to reach the on-call tech." },
      { q: "Is the estimate really free?", a: "Yes. We'll look at the job and give you a written price before any work starts." },
    ],
    about: { heading: "Why homeowners call us back", body: "Replace with years in business, certifications, and what makes this crew different." },
    sections: ["services", "beforeAfter", "reviews", "faq", "about", "map", "contact"],
    suggestedPages: ["Home", "Services", "Service Area", "Reviews", "About", "Free Estimate"],
  },

  "auto-detailing": {
    label: "Auto Detailing",
    schemaType: "AutoWash",
    cta: { label: "Book a detail", href: "#booking" },
    hero: {
      eyebrow: "Mobile & shop detailing",
      headline: "Showroom shine without leaving your driveway",
      subhead: "Interior, exterior and ceramic coating packages. We come to you, or drop it off at the shop.",
    },
    services: {
      heading: "Detail packages",
      description: "Prices vary by vehicle size and condition.",
      items: [
        { name: "Interior detail", description: "Vacuum, shampoo, wipe-down and odor treatment.", price: "From $150" },
        { name: "Full detail", description: "Inside and out, with clay bar and wax.", price: "From $250" },
        { name: "Ceramic coating", description: "Long-lasting protection and gloss.", price: "From $600" },
      ],
    },
    faqs: [
      { q: "Do you come to me?", a: "Yes. We bring our own water and power for most locations." },
      { q: "How long does a full detail take?", a: "Most full details take 3 to 5 hours depending on the vehicle." },
      { q: "Do you remove pet hair?", a: "Yes, pet hair removal is available as an add-on." },
    ],
    about: { heading: "Obsessed with the details", body: "Replace with the owner's story, products used, and certifications." },
    sections: ["services", "beforeAfter", "booking", "reviews", "faq", "map", "contact"],
    suggestedPages: ["Home", "Packages", "Gallery", "Book Online", "Contact"],
  },

  "church-nonprofit": {
    label: "Church & Nonprofit",
    schemaType: "Church",
    cta: { label: "Plan your visit", href: "#contact" },
    hero: {
      eyebrow: "All are welcome",
      headline: "A community you can belong to",
      subhead: "Join us this Sunday. Come as you are, and find a place to connect, serve and grow.",
    },
    services: {
      heading: "Gatherings & ministries",
      description: "Ways to get involved throughout the week.",
      items: [
        { name: "Sunday service", description: "Replace with service times and what to expect." },
        { name: "Kids & youth", description: "Safe, fun programs for every age." },
        { name: "Serve the community", description: "Volunteer opportunities and outreach events." },
      ],
    },
    faqs: [
      { q: "What should I wear?", a: "Whatever you're comfortable in. You'll see everything from jeans to suits." },
      { q: "Is there something for my kids?", a: "Yes. Replace with kids' program details and check-in process." },
      { q: "How can I give?", a: "Replace with online giving details and other ways to give." },
    ],
    about: { heading: "Who we are", body: "Replace with the mission, beliefs or values, and leadership." },
    sections: ["services", "about", "gallery", "faq", "map", "contact"],
    suggestedPages: ["Home", "Plan Your Visit", "Ministries", "Events", "Give", "Contact"],
  },

  boutique: {
    label: "Boutique & Gift Shop",
    schemaType: "Store",
    cta: { label: "Visit the shop", href: "#map" },
    hero: {
      eyebrow: "Locally owned boutique",
      headline: "Gifts and finds you won't see anywhere else",
      subhead: "Hand-picked clothing, home goods and gifts from local makers. New arrivals every week.",
    },
    services: {
      heading: "Shop the collection",
      description: "A taste of what's on the shelves right now.",
      items: [
        { name: "Clothing & accessories", description: "Seasonal styles in a range of sizes." },
        { name: "Home & gifts", description: "Candles, cards, decor and local goods." },
        { name: "Gift cards", description: "Available in store and online." },
      ],
    },
    faqs: [
      { q: "Do you ship?", a: "Replace with shipping or local pickup details." },
      { q: "What's your return policy?", a: "Replace with the return and exchange policy." },
      { q: "Do you carry local makers?", a: "Yes. Replace with a few featured makers." },
    ],
    about: { heading: "Our shop", body: "Replace with the owner's story and what makes the shop worth the trip." },
    sections: ["services", "gallery", "reviews", "faq", "map", "contact"],
    suggestedPages: ["Home", "Shop", "New Arrivals", "About", "Visit Us"],
  },

  restaurant: {
    label: "Restaurant",
    schemaType: "Restaurant",
    cta: { label: "See the menu", href: "#services" },
    hero: {
      eyebrow: "Dine in · Takeout · Catering",
      headline: "Made fresh, served with care",
      subhead: "Replace with the restaurant's style of food and what people come back for.",
    },
    services: {
      heading: "Menu highlights",
      description: "Full menu available in the restaurant and for takeout.",
      items: [
        { name: "Signature dish", description: "Replace with the dish people drive across town for.", price: "$00" },
        { name: "House favorite", description: "Replace with a best seller.", price: "$00" },
        { name: "Weekly special", description: "Rotates every week. Ask your server.", price: "$00" },
      ],
    },
    faqs: [
      { q: "Do you take reservations?", a: "Replace with reservation details." },
      { q: "Do you offer catering?", a: "Yes. Replace with catering sizes and how far ahead to order." },
      { q: "Do you have vegetarian options?", a: "Replace with dietary options." },
    ],
    about: { heading: "Our kitchen", body: "Replace with the family or chef story behind the food." },
    sections: ["services", "gallery", "reviews", "faq", "map", "contact"],
    suggestedPages: ["Home", "Menu", "Order Online", "Catering", "About", "Contact"],
  },

  "game-hobby": {
    label: "Game & Hobby Store",
    schemaType: "HobbyShop",
    cta: { label: "See events", href: "/events" },
    hero: {
      eyebrow: "Games · Cards · Community",
      headline: "Your table is waiting",
      subhead: "Weekly events for every skill level, a room full of players, and fair prices on cards and games. Come play.",
    },
    services: {
      heading: "What's in store",
      description: "Something for every kind of player.",
      items: [
        { name: "Weekly events", description: "Tournaments, leagues and learn-to-play nights." },
        { name: "Buy, sell & trade", description: "Fair trade-in values, cash or store credit." },
        { name: "Play space", description: "Open tables whenever we're open." },
      ],
    },
    faqs: [
      { q: "I've never played. Can I still come?", a: "Yes. Learn-to-play nights are free, we lend you a deck, and events marked Beginner friendly are made for new players." },
      { q: "Do you buy cards and games?", a: "Yes. We pay cash or store credit (credit pays more). See the Sell to Us page for how it works." },
      { q: "How do hot releases work?", a: "For high-demand releases we run a fair drop: one entry per person online, members and regulars drawn first. It keeps product with real players." },
      { q: "Can I book the space for a party?", a: "Yes. Birthday parties, D&D tables and private tournaments. See Book the Space for packages." },
    ],
    about: { heading: "Built by players", body: "Replace with the shop's story and community." },
    sections: ["services", "gallery", "reviews", "faq", "map", "contact"],
    suggestedPages: ["Home", "Events", "Preorders", "Shop", "Sell to Us", "Book the Space", "Membership", "New Players", "Visit"],
  },

  portfolio: {
    label: "Personal Portfolio",
    schemaType: "Person",
    cta: { label: "Get in touch", href: "#contact" },
    hero: {
      eyebrow: "Hi, I'm",
      headline: "Your Name",
      subhead: "One line on what you do and the kind of work or role you're looking for.",
    },
    services: {
      heading: "Selected work",
      description: "A few projects I'm proud of.",
      items: [
        { name: "Project one", description: "What it was, your role, and the result." },
        { name: "Project two", description: "What it was, your role, and the result." },
        { name: "Project three", description: "What it was, your role, and the result." },
      ],
    },
    faqs: [],
    about: { heading: "About me", body: "Replace with a short, personal bio." },
    sections: ["services", "about", "contact"],
    suggestedPages: ["Home", "Work", "About", "Contact"],
  },

  "artist-photographer": {
    label: "Artist & Photographer",
    schemaType: "Person",
    cta: { label: "Inquire", href: "#contact" },
    hero: {
      eyebrow: "Artist & photographer",
      headline: "Your Name",
      subhead: "One line on your medium, style, and what you're available for.",
    },
    services: {
      heading: "Commissions & sessions",
      description: "Replace with what you offer and starting prices.",
      items: [
        { name: "Portrait sessions", description: "Replace with session details.", price: "From $000" },
        { name: "Commissions", description: "Replace with commission details.", price: "From $000" },
        { name: "Prints", description: "Replace with print sizes and ordering.", price: "From $00" },
      ],
    },
    faqs: [],
    about: { heading: "About", body: "Replace with an artist statement or short bio." },
    sections: ["gallery", "services", "about", "contact"],
    suggestedPages: ["Home", "Gallery", "Commissions", "About", "Contact"],
  },
} satisfies Record<string, Preset>;

export type BusinessType = keyof typeof presets;
