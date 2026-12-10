# Mid-point report (Phase 0, week 8)

Written on 10 December 2026, when the week 8 build work was done. The roadmap places week 8 at
22–26 February 2027, so the build is about 11 weeks ahead of the calendar. This report has two
parts: where the project stands now, and the check to repeat with real numbers on
**26 February 2027**.

## Summary

**The mid-point trigger fires: 0 visits and 0 partner clicks.** The cause is not a lack of
demand. The site has not launched. Every page is still a draft, drafts carry `noindex` and stay
out of the sitemap, and there is no domain, analytics or approved affiliate account yet. Until
pages are fact-checked and published, search engines cannot send any visits, however much
content is written.

So the fix plan below is a **launch plan**. Its critical path is: buy the domain, fact-check the
first guides, publish them, and turn on analytics, so that the real mid-point check on
26 February measures actual demand.

## Where things stand

### Built (weeks 1–8)

Counts include the week 8 guides and site audit, which are merged alongside this report.

| Area      | Done                                                                                                                          |
| --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Content   | 29 site guides and 6 destination hubs (Angkor, Bangkok, Ayutthaya, Chiang Mai, Kyoto, Nara), 2 printable etiquette checklists |
| Templates | Guide, hub and checklist pages with JSON-LD, breadcrumbs, schematic maps and draft banners                                    |
| Search    | Typo-tolerant search over all guides, hubs and checklists                                                                     |
| Money     | `/go` link service, "Book this visit" module, A/B test of its position, click logging and revenue report                      |
| Email     | Signup box with double opt-in and welcome emails, dormant until Brevo is connected                                            |
| Quality   | Image pipeline (AVIF/WebP), Core Web Vitals pass, site-wide link, accessibility and JavaScript-error audit in CI              |
| Hosting   | Vercel project with a preview per pull request                                                                                |

### Against the week 8 plan

| Roadmap item                         | Planned by week 8             | Now                                                | Status      |
| ------------------------------------ | ----------------------------- | -------------------------------------------------- | ----------- |
| Site guides written                  | 30 (5 a week, weeks 3–8)      | 29 guides + 6 hubs                                 | On track    |
| Guides published                     | 30                            | 0                                                  | **Blocked** |
| Facts verified                       | All facts on published guides | 0 of 238                                           | **Blocked** |
| Public launch                        | Week 3                        | Not launched                                       | **Blocked** |
| Domain                               | Week 1                        | Not bought                                         | **Blocked** |
| Analytics (Plausible)                | Week 1                        | Not set up (needs the domain)                      | **Blocked** |
| Search Console, sitemap submitted    | Week 1                        | Not set up (needs the domain)                      | **Blocked** |
| Affiliate applications               | Week 2                        | Not sent (decision: after domain and first guides) | Waiting     |
| Email list open                      | Week 4                        | Built, not connected (needs Brevo and domain)      | Waiting     |
| Revenue dashboard                    | Week 7                        | Built, not connected (needs Neon)                  | Waiting     |
| Pinterest, Reddit and forum profiles | Weeks 3–4                     | Not started (needs the domain and live guides)     | Waiting     |

### Metrics

| Metric                       | Mid-point trigger | Gate 1 target (week 12) | Now                  |
| ---------------------------- | ----------------- | ----------------------- | -------------------- |
| Organic visits/month         | Fix plan if < 500 | ≥ 2,000                 | 0                    |
| Partner clicks               | Fix plan if 0     | —                       | 0                    |
| Click-out rate               | —                 | ≥ 3%                    | —                    |
| Email subscribers            | —                 | ≥ 300                   | 0                    |
| Commissions earned           | —                 | ≥ 1                     | 0                    |
| Published guides             | —                 | 50                      | 0                    |
| Fact accuracy (audit sample) | —                 | ≥ 95%                   | —                    |
| Mobile LCP                   | —                 | < 2.5 s                 | Passing in lab tests |

## Fix plan

The single biggest risk is the one the PRD already names: a slow SEO ramp on a new domain. Every
week the site is not indexed is a week lost from the 12-week validation. The plan puts the
domain and the first published guides ahead of any new features.

### 1. This week: unblock launch (you)

1. **Choose and buy the domain** from the shortlist in [brand-names.md](../brand-names.md), then
   follow [setup/domain.md](../setup/domain.md). This unblocks everything below.
2. **Point the domain at Vercel** and set `siteUrl` in `content/site.json`
   ([setup/vercel.md](../setup/vercel.md)). Canonical URLs and the sitemap still point at the old
   GitHub Pages address until then.
3. **Set up Search Console and Plausible** ([search-console.md](../setup/search-console.md),
   [plausible.md](../setup/plausible.md)), so visits are counted from the first day.

### 2. Next two weeks: publish the first 10 guides

1. **Fact-check the Angkor cluster first** (Siem Reap hub and its 9 guides): it was written
   first and has the most commercial intent. Use the worksheets in
   [content/fact-check/](../content/fact-check/README.md); each one lists every fact and its
   source. Budget: about $10 a guide if outsourced (PRD section 12).
2. **Publish** each guide as soon as its required facts are verified: set `"status": "published"`
   and run `npm run build`. The build refuses to publish a guide with unverified required facts.
3. **Submit the sitemap** in Search Console after each batch.

### 3. Weeks 3–4: switch on the money and the list

1. **Send the affiliate applications** ([affiliate-applications.md](../affiliate-applications.md))
   once 10 guides are live: GetYourGuide, Viator and Klook first.
2. **Connect Brevo** so the signup box and contact form go live
   ([setup/brevo.md](../setup/brevo.md)).
3. **Connect Neon** and turn on click logging ([setup/neon.md](../setup/neon.md)), so the revenue
   dashboard has data before the gate.
4. **Start the growth channels** in the roadmap: Pinterest (25 pins), Reddit and forum profiles.

### 4. Keep writing, but publish faster than you write

Until the published count catches up, spend at least as much time fact-checking and publishing
as writing new drafts. Aim for 30 published guides by the real mid-point and 50 by Gate 1.

## The real mid-point check (26 February 2027)

Repeat this check with live numbers. Pull them from Plausible (visits, `email_signup` and
`outbound_partner_click` goals), Search Console (impressions, clicks, indexed pages) and
`npm run revenue -- report` (clicks and EPC by page and position).

| Result                                                        | Action                                                                                                                                                         |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≥ 500 visits/month and partner clicks > 0                     | On track: continue the roadmap.                                                                                                                                |
| < 500 visits/month, but pages indexed and impressions growing | SEO is ramping. Add internal links between hubs and guides, write the planning pages ("kyoto temples 2 days", "nara day trip from kyoto"), and push Pinterest. |
| < 500 visits/month and few pages indexed                      | Technical or trust problem. Check Search Console coverage and fix indexing issues before writing more.                                                         |
| Visits ≥ 500 but 0 clicks                                     | Monetisation problem. Check the "Book this visit" module renders, the A/B test results and that `/go` links resolve to approved partner offers.                |

Record the numbers and the decision here, and in [decisions.md](../decisions.md).
