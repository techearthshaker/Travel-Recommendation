# Affiliate applications

These applications have to be sent by you as the site owner. They need your legal name, payment
details and tax forms, and they create an agreement in your name. This page gives you everything
else: what to prepare, what to write and what to do once you are approved.

Commission rates, cookie windows and approval rules change often. The notes below are
**unverified**: read each programme's current terms before applying.

## 1. Before you apply

Most programmes review the site by hand. A thin site gets rejected, and a rejection can mean
waiting months to reapply.

| Requirement                                      | Status                                                         |
| ------------------------------------------------ | -------------------------------------------------------------- |
| Site live on its own domain                      | ❌ Waiting on the brand and domain decision                    |
| Privacy policy, terms and affiliate disclosure   | ✅ Added in week 2 (lawyer review still pending)               |
| Working contact method                           | ❌ Contact form needs an endpoint, or publish an email address |
| Original content in the niche                    | ⚠️ Angkor briefs written; guides not yet published             |
| An email address on the domain (e.g. partners@…) | ❌ After the domain is chosen                                  |

**Recommendation:** apply to Stay22 and Klook first, since they tend to accept newer sites. Apply to
GetYourGuide, Viator and Booking.com once the five Angkor guides are live, which is the week 3–4
target.

## 2. Programmes

| Programme    | Apply at                                  | What it covers                                    | Notes to check before applying                                                           |
| ------------ | ----------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| GetYourGuide | https://partner.getyourguide.com          | Tours, tickets, activities                        | Strong Angkor inventory; sub-ID support for our `/go` tracking                           |
| Viator       | https://partnerresources.viator.com       | Tours and activities (Tripadvisor)                | Check minimum traffic rules                                                              |
| Klook        | https://affiliate.klook.com               | Asia-focused activities, transfers, passes        | Best fit for Southeast Asia and Japan (JR Pass, transfers)                               |
| Booking.com  | https://www.booking.com/affiliate-program | Hotels                                            | Programme terms for small sites have changed in recent years; check the current route in |
| Stay22       | https://www.stay22.com                    | Hotel maps and links across several booking sites | Easy approval; one integration covers several hotel sites                                |

When you're approved, add each programme to the partner list on `disclosure.html` and record
the account in a shared password manager, not in the repository.

## 3. What to write

**Site name:** TravelBloom (update if the brand changes)

**Site description (about 60 words):**

> TravelBloom is a planning guide to the world's temples, pilgrimage routes and sacred heritage
> sites, starting with Southeast Asia and Japan. Each guide gives verified opening hours, ticket
> prices, dress codes, etiquette and the best time to visit, with the date every fact was
> checked. We recommend tours, passes and hotels that help visitors see these places well and
> respectfully.

**Audience:** independent travellers aged 25 to 55 from the US, UK, Australia and Europe, planning
trips to Cambodia, Thailand, Indonesia, Vietnam and Japan. Culture and heritage focused, with high
intent: they are choosing dates, tickets and guides.

**How we will promote your products:** contextual links and tour cards inside site guides (for
example a sunrise tour on the Angkor Wat guide), all marked as affiliate links. No paid search on
your brand terms, no coupon sites, no email spam.

**Traffic (be honest):** new site, launching in early 2027. Content and SEO plan with a target of
20 published guides in the first 90 days.

## 4. After approval: switch on tracking

All partner links go through `/go/`, so approval only needs a config change in `go/config.json`.
No page content changes.

1. From the partner dashboard, find the parameter names for your affiliate ID and for a
   sub-ID or campaign label. Don't guess them: each partner uses different names.
2. Set the partner's `affiliate` entry, for example:

   ```json
   "affiliate": { "params": { "<id param from dashboard>": "<your id>" }, "subIdParam": "<sub-id param>" }
   ```

3. Add offers under `offers.<partner>`, with each offer's full `https://` URL on the partner's own
   domain. The `/go` page refuses any URL on another host.
4. Link to it from content as `/go/?partner=<key>&offer=<offer-id>&p=<page-slug>&pos=<slot>`, with
   `rel="sponsored noopener"`.
5. Update the unit test in `tests/unit/go.test.js` that checks `affiliate` is null for every
   partner, so it lists the approved partners.
6. Update `disclosure.html` and, if you start recording clicks, `privacy.html` (see
   `docs/legal-review.md`).
