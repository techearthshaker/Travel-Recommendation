# Email

The signup box (PRD D1) appears at the bottom of every guide, hub and checklist page once an email
platform is connected. Until then it stays hidden, so nobody can sign up to a list that doesn't
exist.

The platform is **Brevo** (see [decisions.md](../decisions.md)). Account, form and automation
setup are in [docs/setup/brevo.md](../setup/brevo.md).

## Tracking conversions

On a successful signup, the page fires a `threshold:track` browser event named `email_signup`, with the
page as `source` (for example `site:angkor-wat`). When analytics is added, listen for it:

```js
window.addEventListener("threshold:track", (e) => analytics.track(e.detail.name, e.detail));
```

## Emails

- [Confirmation email](confirmation.md): sent by the platform for double opt-in
- [Welcome email](welcome.md): day 0, checklist and the 5 most-loved guides
- [Day 3 email](day-3.md): "Plan your Angkor visit in 10 minutes"
