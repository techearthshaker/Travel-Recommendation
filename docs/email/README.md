# Email list setup

The signup box (PRD D1) appears at the bottom of every guide, hub and checklist page once an email
platform is connected. Until then it stays hidden, so nobody can sign up to a list that doesn't
exist.

## 1. Choose the platform (needs you)

The PRD suggests **Kit** (formerly ConvertKit) or **Brevo**. Both have free tiers for a small list,
double opt-in and automations for the welcome sequence. Check current pricing and limits before
you choose.

| Need                                       | Kit                | Brevo                  |
| ------------------------------------------ | ------------------ | ---------------------- |
| Double opt-in                              | Yes (per form)     | Yes (per form)         |
| Welcome sequence (automation)              | Yes                | Yes                    |
| Tag subscribers by the page they joined on | Yes (hidden field) | Yes (hidden attribute) |
| Data stored in                             | US                 | EU (France)            |

Brevo keeps data in the EU, which makes GDPR simpler. Kit's creator features are stronger.

## 2. Create the signup form

1. Create a form with **double opt-in turned on**. The platform sends the confirmation email,
   and nobody is subscribed until they click it.
2. Set the confirmation email's text (draft below) and the "thank you" redirect to the site's
   home page.
3. Open the form's **HTML embed code** and copy two things:
   - the form's `action` URL, which goes in `email.endpoint`
   - the `name` of the email input (for example `email_address` on Kit or `EMAIL` on Brevo),
     which goes in `email.emailField`
4. In `content/site.json`, set `email.provider`, `email.endpoint` and `email.emailField`, then
   run `npm run build`.

## 3. Test before you announce it

- Sign up on the live site with your own address. Check that the confirmation email arrives,
  the link works, and the welcome email follows.
- Check the subscriber appears only after you confirm.
- Our form can't read the platform's reply (most platforms block that), so it always says "check
  your inbox". The confirmation email is the real test.

## 4. Update the privacy policy

Before the form goes live, add the email platform to `privacy.html`: what we collect (email
address and the page you signed up on), why (the newsletter and the checklist), where it's stored,
and how to unsubscribe. See `docs/legal-review.md`.

## 5. Tracking conversions

On a successful signup, the page fires a `tb:track` browser event named `email_signup`, with the
page as `source` (for example `site:angkor-wat`). When analytics is added, listen for it:

```js
window.addEventListener("tb:track", (e) => analytics.track(e.detail.name, e.detail));
```

## Emails

- [Confirmation email](confirmation.md): sent by the platform for double opt-in
- [Welcome email](welcome.md): day 0, checklist and the 5 most-loved guides
- [Day 3 email](day-3.md): "Plan your Angkor visit in 10 minutes"
