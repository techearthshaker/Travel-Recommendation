# Vercel

**Decision:** host on Vercel from now, so every pull request gets a preview link and the contact
form can use a serverless function.

## What's already in the repository

- `vercel.json`: build command, output folder and security headers.
- `scripts/build-public.js`: copies only the site's own files into `public/`, which is the only
  folder Vercel serves. Docs, tests, the database and `node_modules` are never published.
- `api/contact.js`: the contact form function at `/api/contact` (sends mail through Brevo).

## You do

1. Create a Vercel account and sign in with GitHub. The free **Hobby** plan is enough for Phase 0.
   (Hobby is for non-commercial use. Once the site earns affiliate revenue, check Vercel's terms;
   the Pro plan may be required.)
2. **Add New → Project**, import `techearthshaker/Travel-Recommendation`.
3. Framework preset: **Other**. Leave the build command, output directory and install command
   empty: `vercel.json` sets them. Deploy.
4. **Settings → Domains**: add your domain (see [domain.md](domain.md)) and create the DNS records
   Vercel shows you at your registrar. Vercel issues the HTTPS certificate automatically.
5. **Settings → Environment Variables**, for the Production environment. These are secrets or
   personal addresses, so they are set here, never in the repository or chat:

   | Name                 | Value                                                                   |
   | -------------------- | ----------------------------------------------------------------------- |
   | `BREVO_API_KEY`      | From [Brevo](brevo.md), step 5                                          |
   | `CONTACT_TO_EMAIL`   | The inbox that should receive contact messages                          |
   | `CONTACT_FROM_EMAIL` | A sender verified in Brevo, for example `hello@<domain>`                |
   | `ALLOWED_ORIGINS`    | `https://<domain>,https://www.<domain>` (blocks posts from other sites) |

   Redeploy after adding them.

6. Optional: **Settings → Git** keeps "preview deployments" on, so each pull request gets its own
   link.

## Send back

- The production URL (for example `https://example.com`).
- Confirmation that the environment variables are set (not their values).

## Then, in the repository

- `contact_us.html`: set `data-endpoint="/api/contact"` on the form, so it appears and posts to the
  function. Test it on the preview link before merging.
- Update `privacy.html`: hosting moves from GitHub Pages to Vercel, and name Brevo as the service
  that delivers contact messages (see `docs/legal-review.md`).
- Decide whether to turn off GitHub Pages, so there is only one copy of the site.

## Check it worked

- The home page, a guide (`/sites/angkor-wat/`) and `/go/?partner=x&offer=y` load on the Vercel URL.
- `https://<domain>/docs/decisions.md`, `/package.json` and `/node_modules/` return 404.
- A test message from the contact form arrives in `CONTACT_TO_EMAIL`, and replying goes to the
  sender.
