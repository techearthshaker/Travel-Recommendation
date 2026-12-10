# Plausible Analytics

**PRD choice:** Plausible for page views and conversions. It sets no cookies, so it needs no
cookie banner. It is a paid service (check the current price; the lean budget allows for it).
A free alternative is self-hosting Plausible Community Edition, but that adds a server to run.

## You do

1. Create a Plausible account and add your domain as a site.
2. Under **Goals**, add custom event goals named:
   - `email_signup` (fired by the signup box)
   - `outbound_partner_click` (fired by `/go` once tracking is switched on)
3. Optionally, share a read-only dashboard link with anyone helping on the project.

## Send back

The exact domain as entered in Plausible.

## Then, in the repository

- Add the Plausible script to every page, and connect the existing `threshold:track` events
  (see [docs/email/README.md](../email/README.md) and [docs/experiments.md](../experiments.md))
  to Plausible goals, with `variant` as a custom property. Load the Plausible script before
  `ab.js`, or the first event of each page view is missed.
- Update `privacy.html` (analytics section) and `docs/legal-review.md`.
- Tests confirm the script loads only from Plausible and no other tracker is added.
