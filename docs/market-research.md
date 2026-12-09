# TravelBloom: Can It Become a Business? Market and Revenue Research

> Written when the project was called TravelBloom. It has since been renamed **Threshold** ([decisions.md](decisions.md)).

_Prepared 9 December 2026_

## 1. Summary

**Short answer: Yes, the market can support an updated version, but not the project as it stands today.** TravelBloom is a front-end learning exercise. It has 13 hard-coded destinations, keyword-only search, no booking path, no traffic and no revenue. Making it a business means rebuilding it as a product with a clear niche. The current code is at most a visual starting point.

| Question                            | Answer                                                                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Is the market big enough?           | Yes. Online travel is worth about **$680–760B in 2026**, and online travel agencies (OTAs) earn about **$107B** of revenue from it.                                                                          |
| Is there room for a small newcomer? | Only in a **narrow niche**. Generic "where should I travel?" sites now compete with Google AI Mode (which can book hotels as of Aug 2026), ChatGPT, Expedia/Layla and well-funded startups such as Mindtrip. |
| Realistic revenue                   | **$0 today.** With good execution, about **$1–3K/yr in year 1**, **$25–55K/yr in year 2** and **$120–270K/yr in year 3**. Years 2–3 assume 50K–250K monthly visits, which most travel sites never reach.     |
| Main revenue sources                | Hotel and activity affiliate commissions, display ads once traffic passes about 50K sessions a month, and optionally a paid premium planner.                                                                 |
| Biggest risk                        | **Getting traffic.** AI search answers generic destination questions without sending a click.                                                                                                                |
| Recommendation                      | Pick one niche, validate it cheaply in about 90 days, and only then build the full product.                                                                                                                  |

---

## 2. Where the project stands today

The site has 3 HTML pages, 71 lines of JavaScript, 333 lines of CSS and a static JSON file.

| Area                           | Current state                                                                                | Commercial impact                                                                                 |
| ------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Content                        | 13 destinations: 3 countries (6 cities), 2 temples and 2 beaches                             | Too little to rank in search or keep visitors                                                     |
| Search                         | Matches only the exact words `beach(es)`, `temple(s)` and `country/countries`                | "Tokyo" or "Japan" returns _No Recommendation Result_                                             |
| Bug                            | `.join()` with no argument puts **commas between result cards** (`travel_recommendation.js`) | Visible defect                                                                                    |
| "BOOK NOW" and "Visit" buttons | Do nothing                                                                                   | **No revenue path at all**                                                                        |
| Contact form                   | Doesn't send anywhere                                                                        | Leads are lost                                                                                    |
| Images                         | Most destination images are **hot-linked from National Geographic and other sites**          | **Copyright and licensing risk** if used commercially. The images can also break without warning. |
| About Us                       | Placeholder copy and a fictional team, including a real celebrity's name ("Mike Tyson")      | Hurts credibility. Must be replaced before launch.                                                |
| Brand                          | "TravelBloom" and this layout look like a widely used course template                        | Many identical sites exist, so it needs a distinct brand                                          |
| Technical basics               | No SEO metadata, no mobile tuning, no analytics, no backend, no accounts                     | Can't be found, measured or personalised                                                          |

**Conclusion:** the existing code adds almost nothing to a business. The opportunity depends on what you build next.

---

## 3. Market size and trends

### 3.1 Market size

- **Global online travel:** about **$761.5B in 2026**, growing about 7.4% a year to about $1.4T by 2035 ([GMI](https://www.gminsights.com/industry-analysis/online-travel-market)). Other firms estimate $622–684B for the same period ([Research and Markets](https://www.researchandmarkets.com/report/online-travel), [Coherent](https://www.coherentmarketinsights.com/market-insight/online-travel-market-2504)). Estimates differ by firm, but every source shows growth.
- **OTA revenue:** about **$107B in 2026**, up from $94B in 2024, growing about 7% a year ([Skift](https://skift.com/2025/12/23/online-travel-is-set-for-growth-but-ai-threatens-the-status-quo/)).
- **AI in trip planning:** about **39–40% of travelers** have already used AI for travel research or planning, and planning is AI's leading travel use case ([Phocuswright](https://www.phocuswire.com/phocuswright-travel-forward-report-2026), [Perk](https://www.perk.com/uk/blog/online-travel-booking-statistics/)).

### 3.2 What has changed in 2025–2026

1. **Google is now a booking competitor.** AI Mode can track flights and **book hotels inside Google** (Aug 2026) ([TechCrunch](https://techcrunch.com/2026/08/27/googles-ai-mode-can-now-track-flight-prices-help-book-hotels-and-more/), [Skift](https://skift.com/2026/08/27/googles-agentic-hotel-booking-tool-comes-to-ai-mode/)). Analysts expect **generic destination guides to lose much of their search traffic**, while specific, high-intent content holds up better ([Salt Agency](https://salt.agency/?p=18880210)).
2. **Consolidation.** **Expedia acquired the AI trip planner Layla** in July 2026 ([Crunchbase News](https://news.crunchbase.com/?p=94304)). Large companies are absorbing the AI-planner category.
3. **Selective funding.** Travel tech raised about $2.2B across 302 rounds in Q1–Q3 2026, and the AI label has not brought back easy money ([Crunchbase News](https://news.crunchbase.com/?p=94304), [PhocusWire](https://www.phocuswire.com/news/startups/investors-raise-bar-ai-powered-travel-startups)). Mindtrip, the leading independent AI planner, has raised only about $19–22.5M ([Tracxn](https://tracxn.com/d/companies/mindtrip/__skw5OkImmDPmw5TMTJ-v7b9JPwaF_6odD0k2DfnEZws), [PhocusWire](https://www.phocuswire.com/hot-25-travel-startups-2025-mindtrip)).

**What this means for TravelBloom:** a general AI travel recommender would compete directly with Google, OpenAI and Expedia. A small team cannot win that fight. **A niche can still win**, because the large players serve the average traveler, and narrow audiences pay well and are underserved.

---

## 4. Competitors

| Competitor                     | What they do                       | Where TravelBloom can't compete     | Where a small player can                                    |
| ------------------------------ | ---------------------------------- | ----------------------------------- | ----------------------------------------------------------- |
| Google AI Mode / Travel        | AI answers, flights, hotel booking | Generic "best beaches in X" queries | Deep, first-hand, niche detail                              |
| ChatGPT / Gemini               | Free itineraries on demand         | Generic itineraries                 | Checked, up-to-date, bookable plans for a specific audience |
| Expedia (+ Layla), Booking.com | Inventory and AI planning          | Inventory and price                 | Curation and community                                      |
| Mindtrip, Wanderlog, TripIt    | Consumer planners                  | Engineering budget                  | A specific niche the generalists ignore                     |
| Travel blogs and creators      | SEO and social content             | Established domain authority        | Better tools combined with content                          |

---

## 5. How it can earn money

### 5.1 Revenue sources and rates

| Source                                | Typical rate                                                                                                                                   | Notes                                                                                                                                                                                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Booking.com affiliate**             | From about 4% of booking value, up to about 40% _of Booking's own commission_ for high-volume partners. The cookie lasts only for the session. | Rates are tiered or negotiated. Check the partner portal. ([Stay22](https://stay22.com/best-commission-travel-affiliate-programs-2026), [Track360](https://track360.io/blog/best-travel-affiliate-programs-2026-operator-rate-card-benchmark))                 |
| **Expedia Group affiliate**           | About 2–6%, with high order values. 7-day cookie.                                                                                              | Rates are not public. ([HostAdvice](https://hostadvice.com/blog/monetization/affiliate-marketing/best-travel-affiliate-programs/))                                                                                                                             |
| **GetYourGuide**                      | About 8%. 31-day cookie.                                                                                                                       | Tours and activities fit a "recommendation" site well. ([AInfluencer](https://ainfluencer.com/travel-affiliate-programs/))                                                                                                                                     |
| **Viator**                            | About 8%, higher in negotiated deals                                                                                                           | ([Xola](https://www.xola.com/articles/a-detailed-guide-to-tour-affiliates/))                                                                                                                                                                                   |
| **Display ads (Mediavine / Raptive)** | Travel RPM of about **$6–20** per 1,000 pageviews. It is seasonal, and drops to about $6–10 off-peak.                                          | Requires about 50K sessions a month (Mediavine) or more. ([EarnifyHub](https://earnifyhub.com/blog/blogging/blog-display-ad-rpm-by-niche-2026), [Playwire](https://www.playwire.com/blog/travel-blog-monetization-revenue-a-seasonal-guide-by-traffic-tier-1)) |
| **Premium planner subscription**      | Typical consumer price $3–10 a month. Free-to-paid conversion is usually 1–4%.                                                                 | Only worth adding once there is a large free audience                                                                                                                                                                                                          |
| **B2B / white label**                 | Sell the recommender to travel agents, hotels or tourism boards                                                                                | Fewer customers but bigger contracts. Needs sales effort.                                                                                                                                                                                                      |
| **Sponsored content**                 | Tourism boards, hotels and tour operators                                                                                                      | Needs an audience first                                                                                                                                                                                                                                        |

### 5.2 Revenue per 1,000 visits (unit economics)

Inputs come from the ranges above. Conversion benchmarks vary widely: affiliate guides put booking conversion at about 0.5% of pageviews, and mobile converts about half as well as desktop ([Travelpayouts](https://www.travelpayouts.com/blog/wp-json/wp/v2/posts/20725), [Stay22](https://community.stay22.com/increasing-conversion-rates-on-online-travel-platforms)).

| Step                                                      | Conservative  | Optimistic     |
| --------------------------------------------------------- | ------------- | -------------- |
| Visitors who click out to a partner                       | 8%            | 15%            |
| Clicks that become a booking                              | 2%            | 4%             |
| Bookings per 1,000 visits                                 | 1.6           | 6              |
| Average commission (hotel and activity mix)               | $12           | $18            |
| **Affiliate revenue per 1,000 visits**                    | **about $19** | **about $108** |
| Display ads (2 pages per visit, RPM $8–15, once eligible) | $16           | $30            |
| **Total per 1,000 visits**                                | **about $35** | **about $138** |

_These are my estimates from the benchmarks above, not guarantees. The midpoint used below is about **$45–90 per 1,000 visits**._

### 5.3 Revenue scenarios

| Stage                        | Monthly visits                                           | Monthly revenue          | **Annual revenue**  | What it takes                                                          |
| ---------------------------- | -------------------------------------------------------- | ------------------------ | ------------------- | ---------------------------------------------------------------------- |
| Today                        | about 0                                                  | $0                       | **$0**              | —                                                                      |
| Year 1 (launch and SEO ramp) | 2K–8K                                                    | $80–300 (affiliate only) | **about $1–3K**     | 50–100 high-quality niche pages and a working booking flow             |
| Year 2 (established niche)   | 40K–60K                                                  | $2K–4.5K                 | **about $25–55K**   | Ad network approval, regular content, an email list                    |
| Year 3 (niche leader)        | 200K–300K                                                | $10K–22K                 | **about $120–270K** | A strong brand, social and video channels, a premium tier or B2B deals |
| Upside: premium tier         | 200K visits, about 60K monthly users, 2% paying at $6/mo | +$7K                     | **+about $85K**     | A planner that is clearly better than free AI tools                    |

**Costs:** hosting, domain and tools about $30–150 a month. AI API calls cost cents per itinerary and should be cached. Content creation is the real cost: either your own time, or about $50–200 per article if outsourced. A lean solo or two-person build can stay **under $5K in year 1** apart from labour.

### 5.4 Probability check

- Most new travel sites **never reach 50K monthly visits**. The bear case, about $0–5K a year, is the most likely outcome _without_ a sharp niche.
- With a defensible niche and steady effort for 2–3 years, the **$25–100K a year** range is realistic for a small team.
- Reaching **$1M+ a year** would need venture-scale traffic (about 1–2M visits a month) or a B2B product. Both are long shots against current competitors.

---

## 6. What to build: recommended direction

### 6.1 Choose one niche (examples)

| Niche                                                                     | Why it can work                                                                |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Temple, pilgrimage and heritage travel** (closest to your current data) | Underserved, high-intent, international audience. Sells tours and guides well. |
| Halal-friendly or dietary-specific travel                                 | Large audience with specific needs that generic AI handles poorly              |
| Accessible (wheelchair-friendly) travel                                   | Strong need, loyal users, B2B potential with hotels                            |
| Family travel with young kids, or pet-friendly travel                     | High order values and repeat trips                                             |
| One region in depth (for example Japan beyond Tokyo and Kyoto)            | Being the "local expert" beats a generic AI answer                             |

### 6.2 Product roadmap

**Phase 0: Validate (weeks 0–12, about $0–500)**

- Fix the join bug, make search match names and countries, add real SEO metadata and analytics.
- Replace hot-linked images with licensed ones (Unsplash/Pexels or your own photos). Replace the placeholder About page.
- Publish 20–30 detailed niche pages with GetYourGuide/Viator and Booking.com links.
- **Go/no-go test:** at least about 2K organic visits a month and at least 3% click-out to partners after 90 days.

**Phase 1: Product (months 3–9)**

- Move the data to a real backend (for example Supabase/Postgres) with hundreds of destinations and filters (budget, season, interests).
- Add an AI itinerary generator grounded in your own curated data, with "Book" buttons that link to partners. This is the step that makes the "BOOK NOW" button earn money.
- Add an email list, saved trips and a mobile-friendly layout.

**Phase 2: Scale (months 9–24)**

- Apply to an ad network, add a premium tier (offline itineraries, price alerts, no ads), and approach local tour operators or tourism boards for sponsorships or B2B licensing.

---

## 7. Risks and how to reduce them

| Risk                                                | Likelihood        | Mitigation                                                                           |
| --------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------ |
| AI search answers queries without a click           | High              | Niche, first-hand, structured content. Build direct channels (email, social, video). |
| Affiliate commission cuts or short cookies          | Medium            | Spread revenue across hotels, tours and ads. Add your own premium tier.              |
| Copyright claims over images                        | High if unchanged | Replace all hot-linked images before launch                                          |
| Seasonality                                         | Medium            | Mix destinations across hemispheres and seasons                                      |
| Inaccurate AI recommendations (closures, safety)    | Medium            | Ground the AI in curated data, show "last verified" dates, add disclaimers           |
| Running out of time or money before traffic arrives | High              | Keep costs low and use the 90-day go/no-go gate                                      |

---

## 8. Verdict

- **As-is:** not commercially viable. Expected revenue is $0.
- **Updated as a general AI travel recommender:** low odds against Google, OpenAI, Expedia and funded startups.
- **Updated as a focused niche recommender with affiliate booking:** **viable as a small business**, with a realistic $25–55K a year by year 2 and $120K+ a year with strong execution by year 3. It needs patience (12–24 months to get meaningful traffic) and steady content work.
- **Next step:** run the 90-day validation in Phase 0 before investing in the full rebuild.

### Sources

- GMI: [Online travel market](https://www.gminsights.com/industry-analysis/online-travel-market)
- Research and Markets: [Online travel](https://www.researchandmarkets.com/report/online-travel)
- Coherent Market Insights: [Online travel market](https://www.coherentmarketinsights.com/market-insight/online-travel-market-2504)
- Skift: [Online travel set for growth, AI threatens status quo](https://skift.com/2025/12/23/online-travel-is-set-for-growth-but-ai-threatens-the-status-quo/)
- Skift: [Google's agentic hotel booking comes to AI Mode](https://skift.com/2026/08/27/googles-agentic-hotel-booking-tool-comes-to-ai-mode/)
- Skift: [Google earnings: AI search changing travel discovery](https://skift.com/2026/02/04/google-earnings-ai-search-q4-2025-travel/)
- TechCrunch: [Google AI Mode flight tracking and hotel booking](https://techcrunch.com/2026/08/27/googles-ai-mode-can-now-track-flight-prices-help-book-hotels-and-more/)
- Phocuswright / PhocusWire: [Travel Forward 2026](https://www.phocuswire.com/phocuswright-travel-forward-report-2026), [Investors raise bar for AI travel startups](https://www.phocuswire.com/news/startups/investors-raise-bar-ai-powered-travel-startups), [Mindtrip](https://www.phocuswire.com/hot-25-travel-startups-2025-mindtrip)
- Crunchbase News: [2026 travel tech funding and M&A](https://news.crunchbase.com/?p=94304)
- Tracxn: [Mindtrip](https://tracxn.com/d/companies/mindtrip/__skw5OkImmDPmw5TMTJ-v7b9JPwaF_6odD0k2DfnEZws)
- Perk: [Online travel booking statistics](https://www.perk.com/uk/blog/online-travel-booking-statistics/)
- Salt Agency: [Google I/O updates for travel brands](https://salt.agency/?p=18880210)
- Affiliate rates: [Stay22](https://stay22.com/best-commission-travel-affiliate-programs-2026), [Track360](https://track360.io/blog/best-travel-affiliate-programs-2026-operator-rate-card-benchmark), [HostAdvice](https://hostadvice.com/blog/monetization/affiliate-marketing/best-travel-affiliate-programs/), [AInfluencer](https://ainfluencer.com/travel-affiliate-programs/), [Xola](https://www.xola.com/articles/a-detailed-guide-to-tour-affiliates/)
- Ad RPM: [EarnifyHub](https://earnifyhub.com/blog/blogging/blog-display-ad-rpm-by-niche-2026), [Playwire](https://www.playwire.com/blog/travel-blog-monetization-revenue-a-seasonal-guide-by-traffic-tier-1)
- Conversion: [Travelpayouts](https://www.travelpayouts.com/blog/wp-json/wp/v2/posts/20725), [Stay22 community](https://community.stay22.com/increasing-conversion-rates-on-online-travel-platforms), [Foundry CRO](https://foundrycro.com/blog/travel-hospitality-marketing-benchmarks-2026/)

_Note: market-size figures differ between research firms, and many affiliate and RPM figures come from vendor or blog sources. Treat them as directional ranges and confirm current terms in each partner program's portal._
