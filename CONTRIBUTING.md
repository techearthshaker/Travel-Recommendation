# Contributing

This is how changes get from an idea to production. It applies to code and to content.

## 1. Start from an issue

Every change starts as an issue, using one of the templates: **Bug report**, **Feature** or
**Site guide**. Features reference a requirement ID from the PRD (section 3 of
[docs/PRD-and-roadmap.md](docs/PRD-and-roadmap.md)) and list acceptance criteria.

Priorities follow the PRD: **P0** must ship in the current phase, **P1** ships if time allows,
**P2** is later.

## 2. Branch

Branch from `master`. Never commit to `master` directly.

### Naming convention

```text
<type>/<description>
<type>/<issue>-<description>
```

| Type       | Use it for                                     | Example                     |
| ---------- | ---------------------------------------------- | --------------------------- |
| `feature`  | New functionality                              | `feature/42-planner-inputs` |
| `fix`      | Bug fixes                                      | `fix/57-search-commas`      |
| `hotfix`   | Urgent fixes to what is live in production     | `hotfix/contact-form-crash` |
| `content`  | New or updated site guides, one site or region | `content/fushimi-inari`     |
| `chore`    | Tooling, dependencies, CI, configuration       | `chore/ci-cache`            |
| `docs`     | Documentation only                             | `docs/branch-naming`        |
| `refactor` | Code changes that do not change behaviour      | `refactor/card-rendering`   |
| `test`     | Adding or fixing tests only                    | `test/contact-form`         |

Rules for the description:

- Lowercase letters, digits and single hyphens only: no spaces, underscores, capitals or `--`.
- 3 to 50 characters, with one slash only (after the type).
- Start with the issue number when there is one: `feature/42-planner-inputs`.
- Say what the branch does, not who made it: `fix/57-search-commas`, not `fix/jack-stuff`.
- For content branches, use the site's slug from its URL: `content/angkor-wat`.

Branches created by tools are exempt: `claude/…`, `dependabot/…` and `renovate/…`.

### Enforcement

- `npm run check:branch` checks the current branch.
- A pre-push hook runs the same check, so a misnamed branch cannot be pushed.
- CI runs it on every pull request; the **Lint and format** check fails if the name is wrong.

To rename a branch before pushing:

```bash
git branch -m feature/42-planner-inputs
```

Keep branches short-lived: open the pull request within a few days, and delete the branch after
merging.

## 3. Commit

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat(search): match city and country names
fix(about): stop script error on pages without a search bar
content(kyoto): add Fushimi Inari guide
chore(ci): cache npm dependencies
```

A pre-commit hook (Husky and lint-staged) formats and lints staged files. If it changes a file,
review the change and commit again.

## 4. Check locally

```bash
npm run check
```

```bash
npm run test:e2e
```

Add or update a test when you change behaviour. Smoke tests live in `tests/`.

## 5. Open a pull request

- Fill in the pull request template, including the definition-of-done checklist.
- Link the issue with `Closes #<number>`.
- Add desktop and mobile screenshots for visual changes.
- Keep it focused: one feature, fix or guide batch per pull request.

## 6. Review and merge

- CI must pass: lint, HTML validation, formatting and Playwright smoke tests.
- At least one approving review. For content, the reviewer checks facts against the sources.
- **Squash and merge**, using the pull request title as a Conventional Commit message.
- Delete the branch after merging.

## Definition of done

A change is done when it:

1. Meets the acceptance criteria in its issue.
2. Passes CI.
3. Has tests for changed behaviour.
4. Sends analytics events for any new user action (PRD section 9).
5. Is accessible: labels, alt text, keyboard use and colour contrast (WCAG 2.2 AA).
6. Uses only licensed images with attribution. No hot-linked images.
7. For content: every fact has an official source and a "Last verified" date, and the guide has
   been reviewed for religious and cultural sensitivity.
8. For affiliate links: they go through the link service, and the disclosure is shown.

## Repository settings (owner)

These are set in GitHub, not in the code. The repository owner turns them on under
**Settings → Branches → Add branch protection rule** for `master`:

- Require a pull request before merging, with 1 approval.
- Require the status checks **Lint and format** and **Smoke tests (Playwright)** to pass.
- Require branches to be up to date before merging.
- Block force pushes and deletions.

Under **Settings → General → Pull Requests**, allow only squash merging and turn on
automatic deletion of head branches.
