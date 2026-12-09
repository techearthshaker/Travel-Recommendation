import { test } from "node:test";
import assert from "node:assert/strict";
import { checkBranchName } from "../../scripts/branch-name.js";

const valid = [
  "feature/42-planner-inputs",
  "feature/planner-inputs",
  "fix/search-commas",
  "hotfix/contact-form-crash",
  "content/fushimi-inari",
  "chore/ci-cache",
  "docs/branch-naming",
  "refactor/card-rendering",
  "test/contact-form",
  "master",
  "claude/zen-mendel-uzhm6r",
  "dependabot/npm_and_yarn/eslint-9.1.0",
];

const invalid = [
  ["my-branch", /type prefix/],
  ["feat/planner", /unknown type/],
  ["Feature/planner", /unknown type/],
  ["feature/Planner-Inputs", /lowercase/],
  ["feature/planner_inputs", /lowercase/],
  ["feature/planner--inputs", /single hyphens/],
  ["feature/-planner", /lowercase/],
  ["feature/planner-", /lowercase/],
  ["feature/ui/planner", /one slash/],
  ["fix/ab", /3–50/],
  [`docs/${"a".repeat(51)}`, /3–50/],
];

for (const name of valid) {
  test(`accepts ${name}`, () => {
    assert.equal(checkBranchName(name).ok, true);
  });
}

for (const [name, reason] of invalid) {
  test(`rejects ${name}`, () => {
    const result = checkBranchName(name);
    assert.equal(result.ok, false);
    assert.match(result.reason, reason);
  });
}
