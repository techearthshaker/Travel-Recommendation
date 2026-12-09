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

The first time you run the smoke tests, install the browser:

```bash
npx playwright install chromium
```

The same checks run in CI on every pull request. A pre-commit hook formats and lints staged files.

## Project layout

| Path                                             | Purpose                                                 |
| ------------------------------------------------ | ------------------------------------------------------- |
| `index.html`, `about_us.html`, `contact_us.html` | Pages                                                   |
| `travel_recommendation.js`                       | Search and result cards                                 |
| `contact.js`                                     | Contact form (set `data-endpoint` in `contact_us.html`) |
| `travel_recommendation.css`                      | Styles                                                  |
| `travel_recommendation_api.json`                 | Destination data, including image credits               |
| `images/`                                        | Licensed photos (credits in `docs/image-credits.md`)    |
| `tests/`                                         | Playwright tests                                        |
| `docs/`                                          | Research, PRD, roadmap and image credits                |
| `docs/content/`                                  | Editorial guidelines, guide template, fact-check list   |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
