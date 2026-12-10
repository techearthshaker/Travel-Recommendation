# Third-party setup

One guide per outside service. Each says what **you** do in that service's dashboard, what to
**send back** (never passwords or API keys: those go straight into the service's own settings),
and what is then changed in the repository.

Dashboards and menu names change often. If a step doesn't match what you see, look for the
nearest equivalent and note the difference in the guide.

## Order

Do them roughly in this order, because later steps depend on earlier ones.

| #   | Service                                    | Why                                             | Depends on                      | Cost (lean plan)        |
| --- | ------------------------------------------ | ----------------------------------------------- | ------------------------------- | ----------------------- |
| 1   | [Brand name](../brand-names.md)            | Everything else uses the name                   | —                               | —                       |
| 2   | [Domain registrar](domain.md)              | The site's address and email sender domain      | Name                            | About $10–20 a year     |
| 3   | [Vercel](vercel.md)                        | Hosting, preview links, contact function        | GitHub, domain                  | Free (Hobby)            |
| 4   | [Brevo](brevo.md)                          | Newsletter, double opt-in, contact form email   | Domain                          | Free tier               |
| 5   | [Google Search Console](search-console.md) | See how Google indexes and ranks the site       | Domain, Vercel                  | Free                    |
| 6   | [Plausible Analytics](plausible.md)        | Privacy-friendly visit and conversion stats     | Domain, Vercel                  | Paid (about $9 a month) |
| 7   | [Pinterest](pinterest.md)                  | Growth channel from roadmap week 3              | Domain                          | Free                    |
| 8   | [Reddit and forums](reddit-forums.md)      | Growth channel from roadmap week 4              | First guides                    | Free                    |
| 9   | [Neon (Postgres)](neon.md)                 | Stores partner clicks for the revenue dashboard | Vercel, first affiliate account | Free tier               |

Affiliate programmes have their own pack: [affiliate-applications.md](../affiliate-applications.md)
(decision: apply after the domain and first guides are live).

## Tracking

Tick these off as you go, and add the date.

- [ ] Name chosen
- [ ] Domain registered
- [ ] Vercel project connected to GitHub
- [ ] Domain pointing to Vercel
- [ ] Brevo account, sender domain verified
- [ ] Brevo signup form live (double opt-in)
- [ ] Contact form live (Vercel function + Brevo)
- [ ] Search Console verified, sitemap submitted
- [ ] Plausible live
- [ ] Neon database connected, migrations run, click logging on
- [ ] Pinterest business account
- [ ] Reddit and forum profiles
