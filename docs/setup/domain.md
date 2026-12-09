# Domain registrar

**Decision:** register the domain once the new brand name is chosen ([brand-names.md](../brand-names.md)).

## You do

1. Pick a registrar that sells at cost or close to it and includes free WHOIS privacy, for
   example Cloudflare Registrar, Porkbun or Namecheap. Compare renewal prices, not just the
   first-year offer.
2. Register the `.com` if available. If not, consider `.travel` or a short variation of the name
   rather than a hyphenated `.com`.
3. Turn on auto-renew and two-factor authentication.
4. Leave DNS at the registrar for now. You'll add records for Vercel and Brevo in the next guides.

## DNS records you'll add later

| For                   | Record                     | Where the value comes from          |
| --------------------- | -------------------------- | ----------------------------------- |
| Website on Vercel     | `A` and/or `CNAME`         | [Vercel](vercel.md), step 4         |
| Email sending (Brevo) | `TXT` (SPF), DKIM, `DMARC` | [Brevo](brevo.md), step 2           |
| Google Search Console | `TXT` verification         | [Search Console](search-console.md) |

## Send back

The domain name, for example `example.com`, and whether you want the site on `www.` or the bare
domain. (Bare domain with `www` redirecting to it is the usual choice.)

## Then, in the repository

- `content/site.json`: set `siteUrl` to `https://<domain>`, then `npm run build`. This updates
  every canonical link and the structured data.
- Rename the brand across pages, emails and docs.
