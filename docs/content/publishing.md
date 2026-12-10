# Publishing a guide

Guides live as JSON in `content/`. `npm run build` turns them into pages and the search index.

| Content file                       | Page                             |
| ---------------------------------- | -------------------------------- |
| `content/sites/<slug>.json`        | `sites/<slug>/index.html`        |
| `content/destinations/<slug>.json` | `destinations/<slug>/index.html` |
| `content/checklists/<slug>.json`   | `checklists/<slug>/index.html`   |

The generated pages and `search-index.json` are committed, because GitHub Pages has no build step.
CI runs `npm run build:check` and fails if they are out of date.

## A guide's life

1. **Draft** (`"status": "draft"`). The page is built with a "Draft" banner and a `noindex` tag,
   and every unverified fact says "Not yet verified. Check locally before you go".
2. **Fact-check.** A second person, not the writer, checks every fact against its `source`
   using the [fact-check checklist](fact-check-checklist.md) and the page's generated
   [worksheet](fact-check/README.md). For each fact they confirm:

   ```json
   "hours": {
     "text": "…",
     "source": "https://official-site.example/hours",
     "verifiedAt": "2027-01-18",
     "verifiedBy": "Initials or name"
   }
   ```

   If the official source says something different, they fix `text`. If nothing official can be
   found, they remove the fact or say "check locally".

3. **Publish.** Set `"status": "published"` and run `npm run build`. The build refuses to publish
   a guide while any required fact is unverified:
   - Sites: hours, ticket price, dress code, best time, time needed, getting there.
   - Destinations: the list in their own `requiredFacts`.

   Published pages show "Last verified <date> · Source" under each fact, drop the draft banner
   and become indexable.

4. **Re-verify** on the cadence in the PRD (top sites every 90 days, others every 180 days): update
   `verifiedAt`, rebuild and commit.

## Writing tips

- Text fields accept `**bold**` and links written as `[label](https://…)` or to other guides
  as `[label](../../sites/<slug>/)`. Everything else is shown as plain text.
- Every site needs an `image` that is in `images/` and listed in `docs/image-credits.md`. After
  adding a photo, run `npm run images` to make its AVIF and WebP copies, then `npm run build`.
- `nearby` lists other site slugs. `tours` lists `/go` offers; a tour only appears once its offer
  exists in `go/config.json`.
