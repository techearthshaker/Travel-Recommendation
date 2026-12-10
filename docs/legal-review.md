# Legal pages: review before launch

`privacy.html`, `terms.html` and `disclosure.html` are plain-language drafts written to match
what the site does **today** (December 2026). They are not legal advice. Before launch, have a
lawyer review them, in particular for:

- GDPR / UK GDPR (EU and UK visitors), including whether we need a named controller and address.
- CCPA/CPRA if we reach the thresholds.
- FTC endorsement guides and the UK CMA/ASA rules on affiliate disclosure.
- Each affiliate programme's own disclosure wording requirements (some require exact text).
- Limitation-of-liability wording in the terms, which varies by country.

## Update the pages when any of these change

| Change                                        | Pages to update                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------- |
| Contact form switched on (e.g. Formspree)     | Privacy: name the processor                                                      |
| Analytics added (Plausible, GA4, …)           | Privacy: what, why, retention; consent banner if it uses cookies                 |
| `clickEndpoint` set in `go/config.json`       | Privacy: we now record clicks (page, partner, position; no IP), stored with Neon |
| Hosting moves from GitHub Pages (e.g. Vercel) | Privacy: hosting section                                                         |
| Newsletter launched                           | Privacy: email provider, unsubscribe                                             |
| First affiliate account approved              | Disclosure: list the partner                                                     |
| Brand or company name decided                 | All three: legal entity and contact address                                      |

Change the "Last updated" date on every edit.
