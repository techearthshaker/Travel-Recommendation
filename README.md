# TravelBloom

A trip planner for temples, pilgrimage routes and heritage sites. Today it is a static site
(HTML, CSS, vanilla JavaScript, and a JSON data file). The plan to grow it into a product is in
[docs/PRD-and-roadmap.md](docs/PRD-and-roadmap.md), and the market research behind it is in
[docs/market-research.md](docs/market-research.md).

## Run it locally

Requires Node.js 22.

```bash
npm install
```

```bash
npm start
```

Then open http://localhost:8080.

## Checks

| Command                | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run lint`         | ESLint on the JavaScript                              |
| `npm run lint:html`    | HTML validation, including accessibility rules        |
| `npm run format:check` | Prettier formatting check (`npm run format` fixes it) |
| `npm run check`        | All three of the above                                |
| `npm run test:unit`    | Unit tests (Node test runner)                         |
| `npm run check:branch` | Checks the branch name against the convention         |
| `npm run test:e2e`     | Playwright smoke tests on desktop and mobile          |
| `npm run db:seed`      | Regenerates the seed SQL from the legacy JSON         |
| `npm run db:check`     | Fails if the seed SQL is out of date                  |

The first time you run the smoke tests, install the browser:

```bash
npx playwright install chromium
```

The same checks run in CI on every pull request. A pre-commit hook formats and lints staged files.

## Project layout

| Path                                             | Purpose                                                          |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| `index.html`, `about_us.html`, `contact_us.html` | Pages                                                            |
| `privacy.html`, `terms.html`, `disclosure.html`  | Policy pages (see `docs/legal-review.md`)                        |
| `go/`                                            | Partner link redirect; partners and offers in `go/config.json`   |
| `db/migrations/`, `db/seed/`                     | Postgres schema and seed data, tested with PGlite                |
| `travel_recommendation.js`                       | Search and result cards                                          |
| `contact.js`                                     | Contact form (set `data-endpoint` in `contact_us.html`)          |
| `travel_recommendation.css`                      | Styles                                                           |
| `travel_recommendation_api.json`                 | Destination data, including image credits                        |
| `images/`                                        | Licensed photos (credits in `docs/image-credits.md`)             |
| `tests/`                                         | Playwright tests; `tests/unit/` for Node unit tests              |
| `docs/`                                          | Research, PRD, roadmap and image credits                         |
| `docs/content/`                                  | Editorial guidelines, guide template, fact-check list            |
| `docs/content/briefs/`                           | Research briefs for upcoming guides                              |
| `docs/affiliate-applications.md`                 | What to send affiliate programmes, and how to switch on tracking |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
