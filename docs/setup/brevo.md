# Brevo

**Decisions:** Brevo for the newsletter (with double opt-in) and for delivering contact form
messages through its transactional email API.

## You do

### 1. Account

Create a Brevo account on the free plan. Turn on two-factor authentication.

### 2. Verify your sending domain

**Senders, Domains & Dedicated IPs → Domains → Add a domain.** Add the DNS records Brevo shows
(DKIM, and the Brevo code) at your registrar, and add SPF and DMARC records if you don't have
them. Without this, emails from `hello@<domain>` are likely to land in spam.

Then add a sender, for example `hello@<domain>`, named after the brand.

### 3. Create the list and signup form

1. **Contacts → Lists**: create a list, for example "Newsletter".
2. **Contacts → Forms**: create a subscription form for that list, with **double opt-in turned
   on**. Paste the confirmation email text from [docs/email/confirmation.md](../email/confirmation.md),
   and set the redirect after confirming to the site's home page.
3. Add a hidden attribute (for example `SOURCE`) if you want to record which page someone signed
   up on.
4. Open the form's **Share → HTML embed code** and find:
   - the form's `action` URL (it usually looks like `https://….sibforms.com/serve/…`)
   - the `name` of the email input (usually `EMAIL`)

### 4. Welcome automation

**Automations → Create → Welcome message**, triggered when a contact is added to the list. Add:

- the welcome email on day 0 ([welcome.md](../email/welcome.md))
- the day-3 email ([day-3.md](../email/day-3.md))

Replace the paths in the emails with full URLs on your domain.

### 5. API key for the contact form

**SMTP & API → API keys → Generate a new API key**, named "Vercel contact form". Paste it
straight into Vercel as `BREVO_API_KEY` ([vercel.md](vercel.md), step 5). Don't send it to anyone,
including in chat, and don't commit it. If it leaks, delete it in Brevo and make a new one.

## Send back

- The form's `action` URL and the email field's `name` from step 3. These are public (they're in
  the page anyway).
- Confirmation that the API key is in Vercel (not the key itself).

## Then, in the repository

- `content/site.json`: set `email.provider` to `"brevo"`, `email.endpoint` to the action URL and
  `email.emailField` to the field name, then `npm run build`. The signup box appears on every
  guide, hub and checklist.
- `privacy.html`: name Brevo, say what's collected (email address and the page signed up on),
  where it's stored (EU) and how to unsubscribe.

## Check it worked

1. Sign up on the live site with your own address. The page says "check your inbox".
2. The confirmation email arrives from your domain, not spam. Click it.
3. You appear in the list only after confirming, and the welcome email arrives.
4. Send a contact form message: it arrives in `CONTACT_TO_EMAIL`, and "reply" goes to the sender.
