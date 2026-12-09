# Decisions

A short record of product and business decisions, newest first. Each one says what was decided,
why, and what it changes. When a decision is reversed, add a new entry rather than editing the old
one.

## 2026-12-09: Brand name is Threshold

| Topic  | Decision                  | Why                                                                                                                                   | Follow-up                                                                                                                           |
| ------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Brand  | **Threshold**             | Crossing into a sacred place: fits every tradition and region on the roadmap. No travel guide or travel company found using the name. | Site, pages, emails and docs renamed. Run a trademark check for travel services before launch.                                      |
| Domain | **Later**; not yet bought | threshold.com, threshold.travel and threshold.guide are taken                                                                         | Search the alternatives in [brand-names.md](brand-names.md), then [domain setup](setup/domain.md) and `content/site.json` `siteUrl` |

## 2026-12-09: Setup decisions before Phase 0 week 5

| #   | Topic                  | Decision                                                   | Why                                                                                     | Follow-up                                                              |
| --- | ---------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Email platform         | **Brevo**                                                  | Free tier, EU data storage (simpler GDPR), automations for the welcome sequence         | [Brevo setup](setup/brevo.md)                                          |
| 2   | Hosting                | **Vercel, from now**                                       | Same host as the long-term Next.js plan, preview link on every PR, serverless functions | [Vercel setup](setup/vercel.md)                                        |
| 3   | Brand                  | **Rebrand** before launch                                  | "TravelBloom" is shared by many course-template sites, which hurts search and domains   | [Name proposals](brand-names.md), then [domain setup](setup/domain.md) |
| 4   | Angkor Wat tradition   | **Hindu and Buddhist** (`multi-faith`)                     | Built as a Hindu temple to Vishnu; a Buddhist place of worship for centuries and today  | Database seed updated to match the guide                               |
| 5   | Fact-checking          | **Someone the founder knows**, using a worksheet per guide | The writer and the fact-checker must be different people                                | [Fact-check worksheets](content/fact-check/README.md)                  |
| 6   | Contact form delivery  | **Vercel function + Brevo** transactional email            | No extra service: reuses the chosen host and email platform                             | `api/contact.js`; [Vercel](setup/vercel.md), [Brevo](setup/brevo.md)   |
| 7   | Year-1 budget          | **Lean (about $5.5K)**                                     | Validate demand before spending on writers and ads                                      | Free tiers wherever possible; roadmap pace stays 5 guides a week       |
| 8   | Affiliate applications | **After the domain and first guides are live**             | Programmes review sites by hand; an early rejection can block reapplying for months     | [Affiliate pack](affiliate-applications.md): Stay22 and Klook first    |

## 2026-11 (PRD): Earlier decisions

| Topic           | Decision                                                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Niche           | Temples, pilgrimage and sacred heritage travel                                                                                     |
| Starting region | Southeast Asia and Japan first, then worldwide: Latin America, North America, Africa, Europe, Middle East and Central Asia, Arctic |
| Branches        | `<type>/[<issue>-]<description>` (see CONTRIBUTING.md)                                                                             |
