# Threshold — PRD & Roadmap

Dec 9, 2026 · Exported from the [live doc](https://claude.ai/artifact/R3BbiS89aCfqwqzRNupJXi), which has the diagrams and comments.

## 1. Summary and recommendation

Rebuild the project (formerly TravelBloom, now **Threshold**) as **the trip planner for temples, pilgrimage routes and heritage sites**, earning from tour and hotel commissions. Validate the niche in 12 weeks before building the full product. The target is about $25–55K a year by month 24, and the go/no-go gates in section 12 stop spending early if traction doesn't appear.

### Why this niche

- **It builds on what exists.** The current data already has a temples category, featuring Angkor Wat and the Taj Mahal.
- **Generic AI answers it poorly.** Dress codes, opening and prayer hours, festival dates, closures, permits and etiquette change often, and are scattered across official sites in several languages. Generic AI tools often get these wrong or leave them out.
- **It is high-intent and monetisable.** Heritage travelers book guided tours, skip-the-line tickets, transfers and nearby hotels, which carry the strongest affiliate commissions (about 8% for tours).
- **Big players don't specialise in it.** Google, Expedia and Mindtrip serve the average traveler and none owns this audience.
- **It is global and evergreen.** Search demand repeats every year around festivals and seasons, so content keeps earning.

### Product vision

_Plan a respectful, well-timed visit to any of the world's great sacred and heritage sites in 10 minutes. Every fact is verified and every ticket is bookable._

### Goals (first 24 months)

| #   | Goal                      | Target                                                   | By                       |
| --- | ------------------------- | -------------------------------------------------------- | ------------------------ |
| G1  | Prove demand              | 2,000 organic visits/month and ≥3% click-out to partners | End of Phase 0 (week 12) |
| G2  | Ship the planner MVP      | 300 site guides live and AI itinerary builder launched   | Month 9                  |
| G3  | Reach sustainable traffic | 50,000 visits/month                                      | Month 18–24              |
| G4  | Earn revenue              | $2,000+/month combined affiliate and ad revenue          | Month 18–24              |
| G5  | Own an audience           | 10,000 email subscribers                                 | Month 24                 |

### Non-goals

- **Not a general travel planner.** We don't cover beaches, nightlife or generic city breaks. The old "beach" and "country" searches are retired.
- **No booking inventory of our own.** Bookings run through partners, so we take no payment handling, customer-service or refund liability.
- **No native mobile app before month 18.** A responsive web app, installable as a PWA, is enough.
- **No social network features** such as user profiles or feeds before product-market fit.
- **No flights.** Commissions are low and the competition is intense.

## 2. Target users

The primary user is a **cultural traveler aged 30–65 planning a 5–14 day trip around specific heritage sites**. They research for weeks, book tours ahead and care about doing things correctly.

### Personas

| Persona                                     | Who                                                          | Job to be done                                                                        | Pain today                                                                                                | What wins them                                                                |
| ------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Maya, the cultural planner** (primary)    | 38, US/UK/AU, mid-high income, 1–2 long trips a year         | "Fit Angkor, Ta Prohm and Banteay Srei into 3 days at the best light, without crowds" | Stitches together 15 tabs of blogs, forums and official sites. Unsure which ticket or tour is legitimate. | Day-by-day plan with timings, crowd tips and bookable tours in one place      |
| **Raj, the pilgrim**                        | 55, diaspora traveler, often travels with parents or a group | "Plan the Char Dham or a Varanasi visit for elderly family members"                   | Access, accessibility and registration rules are confusing. Accurate festival dates are hard to find.     | Verified permit and registration info, accessibility notes, festival calendar |
| **Lena, the first-timer**                   | 27, solo, budget-aware, mobile-first                         | "Visit temples in Kyoto and Bangkok without offending anyone"                         | Etiquette and dress-code anxiety. Afraid of scams and fake guides.                                        | Etiquette checklists, scam warnings, trusted-tour badges                      |
| **Tom, the group organiser** (B2B, Phase 3) | Small tour operator, church or community group leader        | "Build a printable itinerary for 20 people"                                           | Creates itineraries by hand in Word                                                                       | Exportable, branded itineraries                                               |

### Top problems ranked

1. **Accuracy:** opening hours, closures, dress codes and ticket rules are often outdated online.
2. **Timing:** best time of day and season, festivals, crowd peaks.
3. **Logistics:** order of sites, transport between them, how long to spend at each.
4. **Trust:** which tour or guide is legitimate and worth the money.
5. **Respect:** etiquette, photography rules, what to wear and bring.

### Why existing tools fail them

| Tool                              | Gap                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------- |
| ChatGPT / Gemini / Google AI Mode | Fast but generic. Facts are often outdated, with no verification date.          |
| TripAdvisor / forums              | Lots of opinions, little structure, many outdated threads                       |
| Wanderlog / Mindtrip              | Good general planners with no sacred-site depth (etiquette, festivals, permits) |
| Official site pages               | Authoritative but scattered, often not in English, no itinerary help            |
| Travel blogs                      | Detailed but frozen at the author's visit date, and heavy with ads              |

## 3. Product scope and requirements

The MVP has 14 P0 requirements across 4 epics, all shippable by month 9. P0 = must ship for that phase, P1 = ship in the same phase if time allows, P2 = later.

### Epic A: Site guides (content engine)

| ID  | Requirement                                   | Priority | Phase | Acceptance criteria                                                                                                                                                                                          |
| --- | --------------------------------------------- | -------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1  | **Site guide page** for each heritage site    | P0       | 0     | Sections: overview, opening hours, tickets, dress code, etiquette, best time, how long to spend, getting there, nearby sites, tours, FAQ. Every fact section shows a "Last verified" date and a source link. |
| A2  | **Destination hub pages** (city or region)    | P0       | 0     | Lists all sites with filters and a map. Links to the suggested itinerary.                                                                                                                                    |
| A3  | **Festival and closure calendar**             | P1       | 1     | Calendar per site and region, filterable by month. Closures flagged on the site guide.                                                                                                                       |
| A4  | **Etiquette checklist** per religion and site | P0       | 0     | Printable, under 15 items, with icons. Linked from every relevant guide.                                                                                                                                     |
| A5  | Licensed photo gallery                        | P0       | 0     | 3–8 images per site, all CC0/licensed or our own, with an attribution field in the database. Zero hot-linked images.                                                                                         |
| A6  | Accessibility notes                           | P1       | 1     | Steps, wheelchair access, rest areas and elevation, using structured fields                                                                                                                                  |

### Epic B: Search and discovery

| ID  | Requirement                                                                                  | Priority | Phase | Acceptance criteria                                                                                                                                                          |
| --- | -------------------------------------------------------------------------------------------- | -------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1  | **Full-text search** across sites, cities, countries and religions                           | P0       | 0     | "Tokyo", "japan", "temples in kyoto" and "angkor" all return relevant results. Typo-tolerant (one edit). Results in under 300 ms. Replaces the current exact-keyword search. |
| B2  | Filters: country, religion or tradition, site type, UNESCO status, best month, accessibility | P0       | 1     | Filters combine with AND logic. The URL reflects the filters, so results are shareable and indexable.                                                                        |
| B3  | Interactive map view                                                                         | P1       | 1     | Clustered pins. Tapping a pin opens a mini-card with a link to the guide.                                                                                                    |
| B4  | "Similar sites" recommendations                                                              | P2       | 2     | 4 related sites per guide, based on tags and distance                                                                                                                        |

### Epic C: AI trip planner

| ID  | Requirement                                                                                                      | Priority | Phase | Acceptance criteria                                                                                                                           |
| --- | ---------------------------------------------------------------------------------------------------------------- | -------- | ----- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| C1  | **Itinerary builder**: inputs are sites or region, dates, pace, travelers (including elderly or kids) and budget | P0       | 1     | Generates a day-by-day plan in under 20 s. Uses **only sites and facts in our database** (retrieval-grounded). Every item links to its guide. |
| C2  | **Timing intelligence**                                                                                          | P0       | 1     | The plan respects opening hours, closures and festivals for the chosen dates, and flags conflicts with a warning.                             |
| C3  | **Bookable slots**                                                                                               | P0       | 1     | Each day shows matching tours, tickets and hotels from affiliate partners, with "Book" buttons. Every link is tracked.                        |
| C4  | Edit and regenerate                                                                                              | P1       | 1     | Drag to reorder, remove an item, "regenerate day"                                                                                             |
| C5  | Save, share and export                                                                                           | P1       | 1     | Saved to account or email. Share link. PDF export (PDF is part of the premium tier in Phase 2).                                               |
| C6  | Guardrails                                                                                                       | P0       | 1     | No invented sites, prices or hours. If data is missing, the plan says "check locally". Safety and closure notices are pinned to the top.      |

### Epic D: Accounts, retention and monetisation

| ID  | Requirement                                                  | Priority | Phase | Acceptance criteria                                                                                     |
| --- | ------------------------------------------------------------ | -------- | ----- | ------------------------------------------------------------------------------------------------------- |
| D1  | **Email capture** (checklist download, trip-reminder signup) | P0       | 0     | Double opt-in. Synced to the email platform. Conversion is tracked.                                     |
| D2  | Accounts with magic link or Google sign-in                   | P0       | 1     | Saved trips, preferences. GDPR export and delete.                                                       |
| D3  | **Affiliate link layer**                                     | P0       | 0     | Central link service with partner, sub-ID, page and position tracking. Disclosure shown above the fold. |
| D4  | Display ads                                                  | P1       | 2     | Only after 50K sessions/month. Never inside the planner flow. Core Web Vitals stay green.               |
| D5  | Premium tier ("Threshold Plus")                              | P1       | 2     | Offline PDF, unlimited plans, closure and price alerts, ad-free. Stripe billing.                        |
| D6  | Trip reminder emails                                         | P1       | 1     | T–30, T–7 and T–1 day emails: what to pack, closures, tickets not yet booked                            |
| D7  | Contact form that works                                      | P0       | 0     | Sends to inbox and CRM. Spam-protected. Auto-reply.                                                     |

### Out of scope for the MVP

Reviews and UGC, multi-language UI (English first; Spanish, Hindi and Japanese in Phase 3), native apps, flights, group booking tools.

## 4. User flows and page-by-page UX

Every visitor has three ways to reach a partner booking: straight from a guide, through the planner, or later through reminder emails.

_Diagram: Core user flows · MVP, 3 paths to a booking — see the [live doc](https://claude.ai/artifact/R3BbiS89aCfqwqzRNupJXi)._

The guide page is the hub: it carries both the direct booking module and the planner entry point, and it is the main place people join the email list.

### Page specs

| Page                    | URL pattern                | Above the fold                                                                                                         | Below the fold                                                                                                  | Primary CTA           | Secondary CTA         |
| ----------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------- | --------------------- |
| **Home**                | `/`                        | Search bar (B1), one-line value proposition, 6 featured regions                                                        | Festivals this month, popular guides, how the planner works, email signup                                       | Search                | Plan a trip           |
| **Destination hub**     | `/{country}/{city}`        | Region intro, map, filter chips                                                                                        | Site cards (photo, tradition, time needed, best time), sample itinerary, where to stay                          | Open a guide          | Plan this region      |
| **Site guide**          | `/{country}/{city}/{site}` | Name, hero photo, key facts strip (hours, ticket, dress code, time needed, "Last verified" date), affiliate disclosure | Sections from A1, "Book this visit" module (top 3 tours), where to stay, etiquette checklist, FAQ, nearby sites | Book a tour           | Add to my plan        |
| **Planner**             | `/plan`                    | Step 1: sites or region. Step 2: dates and pace. Step 3: travelers and budget.                                         | Live progress while generating                                                                                  | Generate plan         | Save plan             |
| **Plan result**         | `/plan/{share_token}`      | Day tabs, warnings banner (closures, festivals)                                                                        | Per day: timed items with guide links, bookable slots, map, notes                                               | Book this slot        | Save, share or export |
| **Festival calendar**   | `/calendar/{month}`        | Month picker, region filter                                                                                            | Event cards with dates and impact on visits                                                                     | Open the site guide   | Remind me             |
| **Etiquette checklist** | `/etiquette/{tradition}`   | Checklist with icons                                                                                                   | Printable version, related guides                                                                               | Download (email gate) | Open guides           |
| **About**               | `/about`                   | Real founders or brand story, mission, how facts are verified                                                          | Editorial policy, advisers                                                                                      | Contact               | Newsletter            |
| **Contact**             | `/contact`                 | Working form (D7)                                                                                                      | Partnerships, press, correction requests                                                                        | Send                  | Report an error       |

### UX principles

- **Facts first:** hours, tickets and dress code sit above the fold on every guide. They are why people came.
- **Trust signals beside every fact:** "Last verified" date and source link.
- **Booking modules are helpful, not pushy:** at most 2 per guide, never a pop-up.
- **Mobile first:** Thumb-reachable CTAs and a sticky "Book" button on guides.
- **Respectful visual tone:** calm colours, real photography, no clickbait.

## 5. Data model and content specification

All content lives in a Postgres database with **one verified-fact record per field**, so the AI planner and the pages read the same source of truth. The static JSON file is retired.

### Core entities

| Entity          | Key fields                                                                                                                                                                                                                                                | Notes                                                                    |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `site`          | id, slug, name, alt\_names\[\], country, region, city, lat/lng, tradition (Buddhist, Hindu, Christian, Islamic, Shinto, Sikh, Jewish, ancient…), site\_type (temple, shrine, cathedral, mosque, ruin, pilgrimage route), unesco (bool), summary, body\_md | One row per site. Slug is permanent.                                     |
| `site_fact`     | site\_id, fact\_type (hours, ticket\_price, dress\_code, photo\_rule, closure, permit, accessibility), value\_json, source\_url, verified\_at, verified\_by, confidence                                                                                   | Each fact carries its own verification date. Pages show "Last verified". |
| `event`         | site\_id or region\_id, name, start\_date, end\_date, recurrence (lunar, fixed, annual), impact (closed, crowded, special access)                                                                                                                         | Feeds the festival calendar and planner warnings                         |
| `destination`   | id, slug, name, country, parent\_id, intro\_md                                                                                                                                                                                                            | City and region hubs                                                     |
| `media`         | site\_id, url (own storage), license, author, attribution\_text, alt\_text                                                                                                                                                                                | Upload pipeline converts to WebP/AVIF                                    |
| `partner_offer` | site\_id, partner (GetYourGuide, Viator, Klook, Booking.com, Agoda…), offer\_id, title, price\_from, currency, rating, deep\_link, last\_synced                                                                                                           | Synced daily from partner APIs or feeds                                  |
| `itinerary`     | id, user\_id (nullable), inputs\_json, plan\_json, model\_version, created\_at, share\_token                                                                                                                                                              | Stores generated plans, used for analytics and evaluation                |
| `user`          | id, email, auth\_provider, prefs\_json, plan\_tier, consent flags                                                                                                                                                                                         | GDPR export and delete supported                                         |
| `click`         | id, session\_id, page, position, partner, offer\_id, sub\_id, ts                                                                                                                                                                                          | Affiliate attribution and conversion-rate analysis                       |

### Content standard for a site guide

- **Length:** 1,200–2,500 words, scannable, with H2 sections matching requirement A1.
- **Required facts before publishing:** hours, ticket, dress code, best time, time needed, getting there. A missing fact blocks publishing.
- **Sources:** first priority is the official site or tourism board; second, recent visitor reports under 12 months old. A source URL is stored for every fact.
- **Re-verification cadence:** top 50 sites every 90 days, all others every 180 days. Closures are checked monthly in peak season.
- **Original value per page:** at least one element generic AI can't easily copy, such as a timed crowd tip, an annotated map, our own photos or a local-guide quote.
- **Structured data:** `TouristAttraction`, `FAQPage` and `BreadcrumbList` schema on every guide.

### Launch content set (Phase 0 → Phase 1)

| Batch     | Region cluster                                                                        | Sites   | Phase      |
| --------- | ------------------------------------------------------------------------------------- | ------- | ---------- |
| 1         | Cambodia (Angkor complex) + Thailand (Bangkok, Chiang Mai, Ayutthaya)                 | 25      | 0          |
| 2         | Japan (Kyoto, Nara, Nikko, Tokyo)                                                     | 25      | 0          |
| 3         | India (Varanasi, Agra, Amritsar, Madurai, Hampi)                                      | 40      | 1          |
| 4         | Indonesia (Bali, Borobudur, Prambanan) + Myanmar (Bagan)                              | 35      | 1          |
| 5         | Europe (Rome, Camino de Santiago, Istanbul, Greece)                                   | 60      | 1          |
| 6         | Middle East, Latin America (Machu Picchu, Mexico), China, Nepal and Bhutan, Sri Lanka | 115     | 1–2        |
| **Total** |                                                                                       | **300** | by month 9 |

Clustering matters. Covering one region completely builds topical authority with search engines faster than spreading thin across the world.

### Worldwide expansion (months 10–24)

After Southeast Asia and Japan, coverage grows to every inhabited region, one cluster at a time, from 300 to 550 guides by month 24. A new region opens only when the previous one gets at least 50 visits a month per guide on average, so content never spreads thinner than search engines reward.

| Order     | Region                       | Example sites                                                                                                                                                       | New guides | When                   | Notes                                                                                                                                                                                 |
| --------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7         | Latin America in depth       | Cusco and the Sacred Valley, Teotihuacán, Chichén Itzá, Tikal, Bahia's churches                                                                                     | 40         | Phase 2 (Oct–Dec 2027) | Strong tour inventory. Pairs with the Spanish UI in Phase 3.                                                                                                                          |
| 8         | North America                | Spanish missions (San Antonio, California), Mesa Verde, Chaco Canyon, Montreal and Quebec basilicas                                                                 | 50         | Phase 2 (Jan–Mar 2028) | Indigenous sacred sites: written with tribal tourism offices, covering only places open to visitors                                                                                   |
| 9         | Africa                       | Lalibela, Luxor and Karnak, Abu Simbel, Fez, Djenné Great Mosque, Zanzibar Stone Town                                                                               | 60         | Phase 2 (Apr–Jun 2028) | Higher order values for guided tours. A safety-advisory check on every guide.                                                                                                         |
| 10        | Europe in depth              | Mont-Saint-Michel, Meteora, Mount Athos (visitor rules), Santiago, Kraków, Kyiv Pechersk Lavra when advisories allow                                                | 50         | Phase 3 (Jul–Sep 2028) | Highest search competition. Lean on festival and pilgrimage-route content.                                                                                                            |
| 11        | Middle East and Central Asia | Jerusalem, Petra, Isfahan, Samarkand, Bukhara                                                                                                                       | 30         | Phase 3 (Oct–Nov 2028) | Advisory banner essential. Some sites change status quickly.                                                                                                                          |
| 12        | Arctic and Nordic            | Sami heritage sites in Norway, Sweden and Finland, Greenland's churches and Inuit heritage, Iceland's churches and saga sites, Solovetsky Monastery when accessible | 20         | Phase 3 (Dec 2028)     | Small search volume and limited tour inventory, so it is a brand feature, not a revenue driver. Seasonal (summer access, winter auroras). Indigenous content needs community consent. |
| **Total** |                              |                                                                                                                                                                     | **250**    |                        | 300 → 550 guides                                                                                                                                                                      |

## 6. Technical architecture

Use **Next.js on Vercel with Postgres (Supabase)** and a hosted LLM API. Two developers or fewer can run this stack, and static pages keep it fast and cheap. The current HTML/CSS/JS can be reused only as a visual reference.

_Diagram: System architecture · Phase 1 — see the [live doc](https://claude.ai/artifact/R3BbiS89aCfqwqzRNupJXi)._

The planner reads sites and facts from Postgres, sends only those to the LLM, and validates the JSON it returns. Email, analytics and billing (Phase 2) connect to the app as plain third-party services.

### Stack choices

| Layer             | Choice                                                                       | Why                                                                            | Alternative                    |
| ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------ |
| Frontend + server | Next.js (App Router), TypeScript, Tailwind                                   | Static generation and ISR for SEO, API routes for the planner, large ecosystem | Astro (content-only Phase 0)   |
| Hosting           | Vercel                                                                       | Zero-ops, edge CDN, preview deploys                                            | Netlify, Cloudflare Pages      |
| Database + auth   | Supabase (Postgres, auth, storage)                                           | One service for data, magic-link login and images; row-level security          | Neon + Auth.js                 |
| Search            | Postgres full-text + `pg_trgm` for typos                                     | No extra service up to about 5,000 sites                                       | Typesense or Meilisearch later |
| Content admin     | Simple admin screens on Supabase, or Payload CMS                             | Writers edit structured `site_fact` fields, not free text                      | Sanity                         |
| AI                | Hosted LLM API, small/cheap model for drafts, stronger model for final plans | Quality vs cost per plan                                                       | Two providers for fallback     |
| Maps              | MapLibre GL + free OSM-based tiles                                           | No per-load fees at low volume                                                 | Mapbox                         |
| Email             | Kit (ConvertKit) or Brevo                                                    | Automations for the reminder sequence                                          | Beehiiv for newsletter-first   |
| Analytics         | Plausible (web) + PostHog (product funnel)                                   | Privacy-friendly, funnel analysis                                              | GA4                            |
| Payments          | Stripe Billing (Phase 2)                                                     | Subscriptions, tax                                                             | Lemon Squeezy                  |

### Planner pipeline (C1, C2, C6)

1. **Parse inputs:** region or sites, dates, pace (relaxed / normal / packed), travelers, budget.
2. **Retrieve:** candidate sites in the region from Postgres, with hours, closures and festival `event` rows for those dates, travel times between sites and the top offers.
3. **Prompt:** a system prompt with rules (respect hours, max X hours a day by pace, morning slots for crowded sites), the retrieved facts as context and a strict JSON output schema.
4. **Validate:** every `site_id` exists, every timed item falls within opening hours, no day is over its time limit. On failure, regenerate once with the errors added; on a second failure, return the region's hand-written sample plan.
5. **Enrich:** attach offers and guide links, add the warnings banner.
6. **Store and cache:** save to `itinerary` and cache by input hash for 24 h.

Targets: p95 latency under 20 s (stream day by day), LLM cost under $0.05 per plan, and ≥96% pass rate on a 50-case evaluation set.

### Migration from the current repository

- Keep: colour palette and hero styling as a reference, nothing from the old TravelBloom branding: the brand is now Threshold, and `logo.png` (of unknown origin) is to be replaced.
- Convert: the `temples` entries in `travel_recommendation_api.json` become the first `site` rows, with images replaced.
- Retire: the keyword `if/else` search, the comma `.join()` bug and the empty BOOK NOW and Visit buttons.

## 7. Monetization

Tours and tickets are the primary revenue line, hotels the secondary one, then ads and premium once traffic passes 50K visits/month. Revenue lines switch on in this order so none of them slows down growth.

### Revenue lines and when they switch on

| Line                                 | Partners                                                                                       | Typical rate                                            | Switch-on                      | Placement rules                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------- |
| **Tours, tickets, guides**           | GetYourGuide, Viator, Klook (strong in Asia), Tiqets                                           | about 8% per booking, tiered upward with volume         | Phase 0, week 2                | "Book this visit" module under hours and tickets on every guide, plus inside each planner day |
| **Hotels near sites**                | Booking.com, Agoda (Asia), Expedia; or one aggregator such as Stay22 or Travelpayouts to start | about 4% of booking value (Booking.com), 2–6% (Expedia) | Phase 0, week 2                | "Where to stay near X" block, plus a planner nightly slot                                     |
| **Transfers, rail, eSIM, insurance** | 12Go (Asia rail and bus), airport transfers, eSIM and travel insurance programs                | Varies, flat fee or %                                   | Phase 1                        | Contextual, only where the guide's "getting there" section needs it                           |
| **Display ads**                      | Mediavine, then Raptive                                                                        | Travel RPM about $6–20                                  | Phase 2, at 50K sessions/month | Guides only. Never in the planner or checkout path. Max 1 ad per 600 words.                   |
| **Threshold Plus**                   | Stripe                                                                                         | $5/month or $29/year                                    | Phase 2                        | Offline PDF, unlimited plans, closure alerts, ad-free                                         |
| **Sponsorships**                     | Tourism boards, heritage foundations, local tour operators                                     | $500–5,000 per campaign                                 | Phase 3                        | Clearly labelled "Sponsored". Never alters verified facts.                                    |
| **B2B itinerary tool**               | Small tour operators, community groups                                                         | $29–99/month                                            | Phase 3                        | White-label PDF and share link                                                                |

### Affiliate implementation requirements

1. **One link service** (`/go/{partner}/{offer}?p={page}&pos={slot}`) that redirects, logs a `click` row and appends the partner sub-ID. No raw partner links in content.
2. **Daily offer sync** of the top 3 tours per site (title, price, rating, link). Hide an offer if its price data is over 7 days old.
3. **Reconciliation:** a weekly import of partner reports, matched to clicks by sub-ID. Dashboard: EPC (earnings per click) by page, partner and position.
4. **Disclosure:** a one-line affiliate disclosure above the fold on monetised pages, plus a full disclosure page (FTC and UK ASA rules).
5. **A/B tests** of module position and copy. Start with "tours module above the fold vs after hours".

### Unit-economics targets

| Metric                                          | Phase 0 target | Phase 2 target |
| ----------------------------------------------- | -------------- | -------------- |
| Click-out rate (sessions with ≥1 partner click) | ≥3%            | ≥10%           |
| Partner conversion (clicks → bookings)          | measure only   | ≥3%            |
| Revenue per 1,000 sessions (RPS)                | measure only   | ≥$45           |
| Premium conversion (monthly users → paid)       | —              | ≥1.5%          |

## 8. Growth and SEO plan

Growth rests on **long-tail, high-intent search plus Pinterest and email**, because generic "best temples in Asia" queries are increasingly answered by AI. Target the specific questions people ask in the 2–8 weeks before a trip.

### Keyword strategy

| Tier       | Example queries                                                                             | Intent                          | Page type                                          | Priority |
| ---------- | ------------------------------------------------------------------------------------------- | ------------------------------- | -------------------------------------------------- | -------- |
| Logistics  | "angkor wat sunrise ticket time", "fushimi inari opening hours", "golden temple dress code" | Very high, just before visiting | Site guide (A1)                                    | 1        |
| Planning   | "angkor wat 3 day itinerary", "kyoto temples 2 days"                                        | High, booking window            | Itinerary page (generated, then edited by a human) | 1        |
| Timing     | "diwali varanasi 2027 dates", "is borobudur open on vesak"                                  | High, seasonal                  | Calendar and event pages (A3)                      | 2        |
| Etiquette  | "what to wear to a buddhist temple", "can you take photos in the meenakshi temple"          | Medium, strong email capture    | Etiquette checklist (A4)                           | 2        |
| Comparison | "angkor wat vs bagan", "best ayutthaya tour"                                                | High, commercial                | Comparison or "best tours" page                    | 3        |

### Content production cadence

| Phase            | New pages/week | Updates/week | Who                                              |
| ---------------- | -------------- | ------------ | ------------------------------------------------ |
| 0 (weeks 1–12)   | 4–5            | —            | Founder + 1 freelance writer                     |
| 1 (months 4–9)   | 8–10           | 5            | 2 freelance writers + 1 fact-checker (part-time) |
| 2 (months 10–18) | 6–8            | 15           | Same team, more refresh work                     |

The workflow per page: AI-assisted research brief → human writer → fact-check against official sources (fills `site_fact`) → editor → publish → submit to Search Console → share to Pinterest and email.

### Channels

| Channel                                   | Tactic                                                                                                           | KPI                              | Start   |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------- |
| Google organic                            | Topic clusters per region, internal links hub → guide → itinerary, schema markup                                 | Clicks, ranking positions 1–10   | Week 1  |
| AI answer engines                         | Clear facts with dates, `FAQPage` schema, cite-worthy original data (crowd timings) so AI tools cite and link us | Referral visits from AI tools    | Week 1  |
| Pinterest                                 | 5 pins per guide (vertical images, checklists)                                                                   | Outbound clicks                  | Week 3  |
| Email                                     | Lead magnets: printable etiquette checklist, "Festival calendar 2027". Weekly "Sacred Places" newsletter.        | Subscribers, open rate ≥40%      | Week 2  |
| Reddit, forums, Facebook groups           | Answer questions helpfully and link only when relevant (r/solotravel, r/JapanTravel, r/india)                    | Referral visits                  | Week 4  |
| YouTube Shorts / Instagram Reels / TikTok | 30-second "do and don't" etiquette clips, "best time to visit" clips                                             | Follows, profile link clicks     | Phase 1 |
| Partnerships                              | Guest posts with heritage travel bloggers, local guide co-content                                                | Backlinks (target 30 by month 9) | Phase 1 |
| PR                                        | Annual data report ("Most crowded sacred sites by hour") pitched to travel media                                 | Press links                      | Phase 2 |

### Email lifecycle

1. Welcome (day 0): checklist download + the 5 most-loved guides.
2. Day 3: "Plan your trip in 10 minutes" (planner CTA).
3. Weekly newsletter: one site deep-dive, festivals next month, one tour offer.
4. Trip reminders (D6): T–30, T–7, T–1 days.

## 9. Success metrics

The north-star metric is **trips planned that reach a partner booking click**, counted weekly. It combines the three things that must all work: getting found, being useful and earning money.

It breaks down as: **weekly sessions × % of sessions that view a guide or plan × % that click a partner**. Revenue then equals partner clicks × conversion × average commission, plus ads and premium.

### Targets by phase

| Metric                       | Week 12 (gate 1) | Month 9 (gate 2) | Month 18 | Month 24     |
| ---------------------------- | ---------------- | ---------------- | -------- | ------------ |
| Published site guides        | 50               | 300              | 450      | 550          |
| Organic visits/month         | 2,000            | 15,000           | 50,000   | 80,000       |
| Click-out rate               | ≥3%              | ≥7%              | ≥10%     | ≥10%         |
| Itineraries generated/month  | —                | 1,500            | 6,000    | 10,000       |
| Email subscribers            | 300              | 2,500            | 7,000    | 10,000       |
| Monthly revenue              | first commission | $400             | $2,000   | $3,500–4,500 |
| Fact accuracy (audit sample) | ≥95%             | ≥98%             | ≥98%     | ≥98%         |

### Product-health metrics

- **Planner completion rate:** started → plan generated ≥70%. Plan → saved or shared ≥25%.
- **Engagement:** guide scroll depth to "tickets" ≥50%. Average engaged time ≥1:30.
- **Retention:** 4-week returning users ≥15% (trip planning is episodic, so email carries retention).
- **Performance:** LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on 75% of mobile page loads.
- **AI quality:** ≤4% of generated plans flagged by users or an automated check for wrong hours or closures.

### Analytics events (minimum tracking plan)

| Event                                          | Properties                                | Used for                     |
| ---------------------------------------------- | ----------------------------------------- | ---------------------------- |
| `search_performed`                             | query, results\_count, filters            | Search quality, content gaps |
| `guide_viewed`                                 | site\_id, source (organic, email, social) | Traffic by page              |
| `offer_clicked`                                | partner, offer\_id, page, position        | Click-out rate, EPC          |
| `planner_started` / `planner_generated`        | inputs, latency\_ms, model\_version       | Funnel, cost, speed          |
| `plan_saved` / `plan_shared` / `plan_exported` | itinerary\_id                             | Retention signals            |
| `email_signup`                                 | lead\_magnet, page                        | Lead conversion              |
| `fact_reported`                                | site\_id, fact\_type                      | Accuracy loop                |
| `subscription_started` / `canceled`            | plan, price                               | Premium (Phase 2)            |

Tools: Plausible or GA4 for web analytics, PostHog for the product funnel, Google Search Console for SEO, plus a weekly metrics review every Monday.

## 10. Non-functional, legal and compliance requirements

Two blockers must be cleared before any public launch: **every hot-linked image must be replaced, and the placeholder About page must be rewritten**. Everything else here is built in from Phase 0.

### Launch blockers (fix in week 1)

- [ ] Remove all images hot-linked from National Geographic and other third-party sites in `travel_recommendation_api.json`. Use only CC0/licensed (Unsplash, Pexels, Wikimedia Commons with attribution) or our own photos.
- [ ] Replace the placeholder About page and fictional team ("John Doe", "Mike Tyson") with real founders or a plain brand story.
- [ ] Make the contact form actually send, or remove it.
- [ ] Choose and register a distinctive brand and domain, and check trademarks (the "TravelBloom" name and layout match a widely used course template). Brand chosen: **Threshold** (2026-12-09); domain and trademark check still to do.

### Legal and policy

| Area                  | Requirement                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Affiliate disclosure  | FTC (US) and ASA/CMA (UK) compliant: short notice above the fold plus a full disclosure page                              |
| Privacy               | Privacy policy, cookie consent banner (EU/UK), GDPR/CCPA data export and delete, data processing agreements with vendors  |
| Terms                 | Terms of use: recommendations are informational; bookings are contracts with partners, not with us                        |
| AI disclosure         | Label AI-generated itineraries and state that facts come from our verified database with dates                            |
| Image licensing       | `media.license` and `attribution_text` required for every image. Monthly audit for unlicensed files.                      |
| Religious sensitivity | Editorial guidelines reviewed by advisers from each tradition covered. No mockery. Neutral tone. Correct names and terms. |
| Safety                | Travel-advisory banner for regions with active government advisories (US State Dept, UK FCDO)                             |

### Non-functional

| Area            | Requirement                                                                                                                                                      |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Performance     | Static or ISR pages, mobile LCP < 2.5 s, page weight < 1.2 MB, AVIF/WebP images                                                                                  |
| Accessibility   | WCAG 2.2 AA: alt text on every image, contrast, keyboard navigation, screen-reader-tested planner                                                                |
| SEO             | Clean URLs (`/japan/kyoto/fushimi-inari`), sitemap.xml, canonical tags, hreflang ready, structured data                                                          |
| Reliability     | 99.5% uptime. Planner degrades gracefully: if the AI provider fails, show the pre-built sample itinerary for that region.                                        |
| Security        | HTTPS, secrets in env vars, rate limits on planner and forms, bot protection, dependency scanning                                                                |
| AI cost control | Cache plans by input hash. Cap of 3 plans/day for anonymous users and 10/day for free accounts. Budget alert at $200/month.                                      |
| AI accuracy     | Retrieval-grounded prompts, JSON schema output, validator rejects any site ID not in the database, 50-case evaluation set run before each prompt or model change |

## 11. Detailed roadmap

Work starts on **Monday 4 January 2027** and runs in four phases over 24 months. Each phase ends at a go/no-go gate (criteria in section 12). Phases 0 and 1 are planned week by week, Phases 2 and 3 month by month.

_Diagram: Roadmap · Jan 2027 to Dec 2028, 4 phases, 3 gates — see the [live doc](https://claude.ai/artifact/R3BbiS89aCfqwqzRNupJXi)._

The planner is built only after Gate 1 proves people find and click the guides. Paid features wait until Gate 2.

### Phase 0: Validate (weeks 1–12, 4 Jan – 26 Mar 2027)

Goal: 50 guides live, 2,000 visits/month, ≥3% click-out, ≥300 subscribers.

| Week | Dates     | Product and engineering                                                                                                                                     | Content                                                                  | Growth and monetisation                                                                        | Deliverable                             |
| ---- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1    | 4–8 Jan   | Confirm niche, brand, domain. Set up repo, Next.js, Vercel, Supabase, analytics, Search Console. Remove hot-linked images. Rewrite About. Fix contact form. | Editorial guidelines, guide template, fact-check checklist               | —                                                                                              | Staging site, launch blockers cleared   |
| 2    | 11–15 Jan | Data model (`site`, `site_fact`, `media`, `destination`). Import temples from the old JSON. `/go` link service v1.                                          | Research briefs for Angkor cluster                                       | Apply to GetYourGuide, Viator, Klook, Booking.com or Stay22. Privacy, terms, disclosure pages. | Affiliate applications sent, `/go` live |
| 3    | 18–22 Jan | Guide (A1) and hub (A2) templates with schema. Search (B1) with typo tolerance.                                                                             | 5 guides: Angkor Wat, Bayon, Ta Prohm, Banteay Srei, Siem Reap hub       | Pinterest business account                                                                     | **Public launch** with 5 guides         |
| 4    | 25–29 Jan | Email capture (D1), welcome email, "Book this visit" module                                                                                                 | 5 guides: Angkor complex                                                 | Buddhist etiquette checklist as lead magnet. Reddit and forum profiles.                        | Email list open                         |
| 5    | 1–5 Feb   | Sitemap, canonicals, image pipeline (AVIF/WebP)                                                                                                             | 5 guides: Bangkok                                                        | First weekly newsletter. 25 pins.                                                              | —                                       |
| 6    | 8–12 Feb  | Core Web Vitals pass. A/B test v1: booking module above vs below hours.                                                                                     | 5 guides: Ayutthaya, Chiang Mai                                          | Keyword research for the Japan cluster                                                         | Mobile LCP < 2.5 s                      |
| 7    | 15–19 Feb | Click dashboard (EPC by page and position)                                                                                                                  | 5 guides: Kyoto                                                          | Shinto and Japanese temple etiquette checklist                                                 | Revenue dashboard                       |
| 8    | 22–26 Feb | Bug fixes from analytics                                                                                                                                    | 5 guides: Kyoto, Nara                                                    | **Mid-point check**: under 500 visits/month or zero clicks triggers a fix plan                 | Mid-point report                        |
| 9    | 1–5 Mar   | Sample itinerary page template                                                                                                                              | 5 guides: Nikko, Tokyo. Hand-written plans: Angkor 3 days, Kyoto 2 days. | Answer 10 relevant forum threads                                                               | 2 itinerary pages                       |
| 10   | 8–12 Mar  | —                                                                                                                                                           | 5 guides: Japan                                                          | Outreach for 5 backlinks (guest posts, local guides)                                           | —                                       |
| 11   | 15–19 Mar | Search improvements from `search_performed` logs                                                                                                            | 5 guides. Refresh top 10 pages using Search Console queries.             | Second A/B test                                                                                | —                                       |
| 12   | 22–26 Mar | —                                                                                                                                                           | Final 5 guides (**50 total**)                                            | Gate 1 metrics pulled                                                                          | **Gate 1 report (31 Mar)**              |

### Phase 1: Build the MVP (months 4–9, 5 Apr – 24 Sep 2027)

Goal: AI planner live, 300 guides, 15,000 visits/month, ≥$400/month. Content runs in parallel at 8–10 guides a week: India in April–May, Indonesia and Myanmar in June–July, Europe in August–September.

| Sprint | Dates         | Product and engineering                                                                                                | Growth and monetisation                                 | Deliverable                             |
| ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- |
| S1     | 5–16 Apr      | Planner design: JSON schema, prompt v1, 50-case evaluation set. `event` table and festival data for SE Asia and Japan. | Planner waitlist on every guide                         | Planner spec + eval set                 |
| S2     | 19–30 Apr     | Retrieval and validator (C6). Travel times between sites. Planner input steps 1–3.                                     | —                                                       | Planner alpha (internal)                |
| S3     | 3–14 May      | Plan result page, warnings banner, offers per day (C3). Offer sync job v1.                                             | Partner feeds connected                                 | End-to-end plan with booking links      |
| S4     | 17–28 May     | Eval run and fixes. Caching, rate limits, cost alert.                                                                  | **Closed beta** with 50 subscribers                     | ≥96% eval pass. **100 guides.**         |
| S5     | 31 May–11 Jun | Beta fixes. Stream plans day by day.                                                                                   | **Public planner launch**: email, Reddit, Pinterest     | Planner live (C1–C3, C6)                |
| S6     | 14–25 Jun     | Filters (B2) with indexable URLs. Festival calendar (A3).                                                              | "Festival calendar 2027–28" lead magnet                 | Calendar live                           |
| S7     | 28 Jun–9 Jul  | Accounts (D2), saved plans. Edit and regenerate (C4).                                                                  | —                                                       | Accounts live                           |
| S8     | 12–23 Jul     | Share link and PDF export (C5). Trip reminder emails (D6).                                                             | Reminder sequence live                                  | **200 guides**                          |
| S9     | 26 Jul–6 Aug  | Map view (B3). Accessibility notes (A6).                                                                               | —                                                       | Map live                                |
| S10    | 9–20 Aug      | Rail, transfer, eSIM and insurance partner links                                                                       | Booking-module A/B tests round 3                        | 4 revenue lines active                  |
| S11    | 23 Aug–3 Sep  | Performance and WCAG 2.2 AA audit                                                                                      | Accuracy audit: 100 random facts                        | Audit reports                           |
| S12    | 6–17 Sep      | Fixes from audits                                                                                                      | 30 backlinks total. Short-video program (4 clips/week). | —                                       |
| S13    | 20–24 Sep     | Stabilise                                                                                                              | Gate 2 metrics pulled                                   | **300 guides. Gate 2 report (30 Sep).** |

### Phase 2: Monetize and scale (months 10–18, Oct 2027 – Jun 2028)

Goal: 50,000 visits/month and ≥$2,000/month.

| Month    | Product                                                       | Content                                                                  | Growth and monetisation                     |
| -------- | ------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------- |
| Oct 2027 | Build Plus: Stripe, offline PDF, closure alerts, ad-free (D5) | Re-verify top 50 sites                                                   | Plus waitlist                               |
| Nov 2027 | **Launch Plus** ($5/month, $29/year)                          | Festival guides for 2028                                                 | Holiday-season trip-planning campaign       |
| Dec 2027 | Similar sites (B4)                                            | 350 guides                                                               | Annual data report pitched to travel media  |
| Jan 2028 | Travel-advisory banner automation                             | SEO refresh round 2                                                      | Renegotiate partner rates using volume data |
| Feb 2028 | Ad slots built (D4), switched on only at ≥50K sessions/month  | 400 guides                                                               | Apply to Mediavine when eligible            |
| Mar 2028 | Plus pricing test                                             | Long-form YouTube pilots (3 videos)                                      | Email list to 6,000                         |
| Apr 2028 | Planner v2: multi-country trips                               | Africa cluster (60 guides; Latin America and North America done Oct–Mar) | Sponsorship media kit                       |
| May 2028 | Performance pass                                              | 450 guides                                                               | First tourism-board outreach (10 boards)    |
| Jun 2028 | —                                                             | Re-verify all sites older than 180 days                                  | **Gate 3 report (30 Jun)**                  |

### Phase 3: Expand (months 19–24, Jul – Dec 2028)

Goal: 80,000 visits/month, $3,500–4,500/month, a second revenue base, and the last 3 regions: Europe in depth, Middle East and Central Asia, Arctic and Nordic (section 5).

| Month    | Focus                                                                                | Deliverable                 |
| -------- | ------------------------------------------------------------------------------------ | --------------------------- |
| Jul 2028 | B2B itinerary tool: branded PDF and share links for tour operators and group leaders | Beta with 10 operators      |
| Aug 2028 | B2B pricing ($29–99/month) and onboarding                                            | First 5 paying B2B accounts |
| Sep 2028 | Spanish UI + translation of the top 50 guides                                        | Spanish site live           |
| Oct 2028 | Second language (Hindi or Japanese, chosen from traffic data)                        | Second language live        |
| Nov 2028 | Sponsored campaigns with tourism boards and heritage foundations                     | 2 campaigns delivered       |
| Dec 2028 | Year-2 review: native app decision, hiring, fundraising or stay bootstrapped         | 2029 plan. **550 guides.**  |

## 12. Team, budget, risks and go/no-go gates

The recommended path is **lean: about $5,500 cash in year 1**, with the founder writing most guides and a part-time fact-checker. The accelerated path (about $36,000) only makes sense after gate 1 is passed and if you want to reach 300 guides faster.

### Team

| Role                                          | Phase 0                           | Phase 1                    | Phase 2+  |
| --------------------------------------------- | --------------------------------- | -------------------------- | --------- |
| Founder: product, content lead, SEO           | Full-time or 20+ h/week           | Same                       | Same      |
| Full-stack developer (Next.js, Postgres)      | Founder or freelancer, about 60 h | Part-time, about 15 h/week | As needed |
| Freelance writer(s)                           | 0–1                               | 1–2 (accelerated path)     | 2         |
| Fact-checker / editor                         | —                                 | Part-time                  | Part-time |
| Advisers per tradition (unpaid or honorarium) | 1–2                               | 4–5                        | 5+        |
| Social / video creator                        | —                                 | Freelance, 4 clips/week    | Freelance |

### Year-1 cash budget (excludes founder time; prices approximate)

| Item                                         | Lean             | Accelerated       |
| -------------------------------------------- | ---------------- | ----------------- |
| Domain, business email                       | $50              | $50               |
| Hosting (Vercel Pro, about $20/month)        | $240             | $240              |
| Database (Supabase Pro from month 4)         | $225             | $225              |
| Email platform                               | $300             | $300              |
| AI API (research assistance + planner)       | $600             | $1,200            |
| Analytics                                    | $150             | $150              |
| Photos (mostly own or free, some paid)       | $200             | $800              |
| Legal templates (privacy, terms, disclosure) | $300             | $1,000            |
| Brand and logo design                        | $500             | $1,500            |
| Fact-checking (300 guides × about $10)       | $3,000           | $3,000            |
| Freelance writers (250 guides × about $110)  | —                | $27,500           |
| **Total**                                    | **about $5,565** | **about $35,965** |

### Go/no-go gates

| Gate                | When                            | Pass (go)                                                                          | Partial (extend 8 weeks and adjust)              | Fail (stop or pivot)                                                   |
| ------------------- | ------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------- |
| **Gate 1: Demand**  | Week 12 (end of March 2027)     | ≥2,000 organic visits/month, ≥3% click-out, ≥300 subscribers, ≥1 commission earned | 800–2,000 visits with ≥30% month-on-month growth | <800 visits and flat: pivot to one region (such as Japan only) or stop |
| **Gate 2: Product** | Month 9 (end of September 2027) | ≥15,000 visits/month, ≥7% click-out, planner completion ≥70%, ≥$400/month          | 8,000–15,000 visits, growing                     | <8,000 and flat: freeze new features, content only                     |
| **Gate 3: Scale**   | Month 18 (end of June 2028)     | ≥50,000 visits/month, ≥$2,000/month                                                | 30,000–50,000                                    | Below 30,000: keep as a side business, no hiring                       |

### Top risks

| Risk                                             | Likelihood | Impact | Mitigation                                                                                      | Early warning signal                             |
| ------------------------------------------------ | ---------- | ------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| AI search answers queries with no click          | High       | High   | Target logistics and booking queries; original data; email and Pinterest; get cited by AI tools | Search impressions rising while clicks stay flat |
| Slow SEO ramp (new domain)                       | High       | High   | Clustered content, internal links, 30 backlinks by month 9, Pinterest from week 3               | <500 visits at week 8                            |
| Wrong facts damage trust (closures, dress codes) | Medium     | High   | `site_fact` verification dates, re-check cadence, "report an error" button, accuracy audit      | Accuracy audit <95%, error reports >5/week       |
| Partner commission cuts or account bans          | Medium     | Medium | Diversify: ≥3 tour partners and ≥2 hotel partners, follow each program's rules                  | One partner >60% of revenue                      |
| AI planner cost overruns                         | Low        | Medium | Caching, rate limits, cheaper model for drafts, budget alert                                    | Cost per plan >$0.05                             |
| Religious or cultural offence                    | Low        | High   | Adviser review, editorial guidelines, fast correction process                                   | Complaints, negative social posts                |
| Founder burnout                                  | Medium     | High   | Fixed weekly cadence, outsource fact-checking first, honest gate decisions                      | Missed content targets 3 weeks in a row          |

## 13. Open questions

Most open questions are now decided; see [decisions.md](decisions.md) for the reasons and follow-ups.

- [x] **Niche:** temples, pilgrimage and heritage sites.
- [x] **Time and money:** lean budget (about $5.5K) for year 1. Founder hours per week are still to be confirmed.
- [x] **Brand:** rebranded to **Threshold** (2026-12-09). Domain still to buy; see [brand-names.md](brand-names.md).
- [x] **Starting region:** Southeast Asia + Japan first, then worldwide in the order set in section 5, ending with the Arctic.
- [x] **Hosting and email:** Vercel from Phase 0, and Brevo for the newsletter and contact form.
- [ ] **Developer:** will you build it yourself, or hire a freelancer for about 60 hours in Phase 0?
- [ ] **Founder hours per week:** sets how realistic the 5-guides-a-week pace is.
