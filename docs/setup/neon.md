# Neon (Postgres database)

**Why:** partner clicks need to be stored somewhere so they can be matched to commissions and
reported as EPC (earnings per click). The site already has a Postgres schema (`db/migrations/`),
with `click` and `commission` tables. Neon hosts Postgres with a free tier and connects to Vercel
in a few clicks. Any other Postgres host works too: only `DATABASE_URL` changes.

**When:** once the first affiliate account is approved and partner offers are in
`go/config.json`. Until then there is nothing to count.

**Cost:** free tier (check the current limits; clicks are a few small rows a day at this stage).

## You do

1. In Vercel, open the **threshold** project → **Storage** (or **Integrations** → Marketplace) →
   add **Neon** Postgres, and connect it to the project for Production and Preview.
   This creates the database and adds `DATABASE_URL` to the project's environment variables.
   If you'd rather sign up at neon.tech directly, create a project in a region close to Vercel's
   (for example, Washington D.C. / `us-east-1`), copy its connection string and add it in Vercel
   as `DATABASE_URL` yourself.
2. In Neon's **SQL Editor**, run each file in `db/migrations/` in order (`001_…`, then `002_…`).
   Paste the file's contents and press Run.
3. In Vercel → Settings → Environment Variables, check that `ALLOWED_ORIGINS` (already used by the
   contact form) lists your domain. The click endpoint uses it too.

Never paste the connection string into chat, an issue or a commit. It contains the password.

## Send back

- "Neon is set up and the migrations have run." Nothing else.

## Then, in the repository

- Set `"clickEndpoint": "/api/click"` in `go/config.json`. From the next deploy, every `/go` click
  writes one row to the `click` table (partner, offer, page, position and sub-ID; no IP address,
  no cookie).
- Update `privacy.html`: it currently says we don't record partner clicks. See
  [legal-review.md](../legal-review.md).
- To run the revenue report from your own computer, put `DATABASE_URL` in a `.env` file (it is
  git-ignored) and follow [revenue-dashboard.md](../revenue-dashboard.md).

## Check it works

1. On the live site, open a guide with a partner offer and click it.
2. In Neon's SQL Editor: `select * from click order by created_at desc limit 5;`
   The click should be there within a few seconds.
