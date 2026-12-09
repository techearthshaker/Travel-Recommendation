#!/usr/bin/env node
// Usage: node scripts/check-branch-name.js [branch]
// Without an argument it checks GITHUB_HEAD_REF (in CI) or the current git branch.
import { execSync } from "node:child_process";
import { checkBranchName, TYPES } from "./branch-name.js";

const name =
  process.argv[2] ||
  process.env.GITHUB_HEAD_REF ||
  execSync("git rev-parse --abbrev-ref HEAD", { encoding: "utf8" }).trim();

if (name === "HEAD") {
  console.log("Detached HEAD: no branch name to check.");
  process.exit(0);
}

const result = checkBranchName(name);
if (result.ok) {
  console.log(`Branch name "${name}" follows the convention.`);
} else {
  console.error(`Branch name "${name}" does not follow the convention: ${result.reason}.`);
  console.error(`\nExpected <type>/<description>, where type is one of: ${TYPES.join(", ")}.`);
  console.error("Examples: feature/42-planner-inputs, fix/search-commas, content/fushimi-inari");
  console.error(`Rename it with: git branch -m <new-name>   (see CONTRIBUTING.md, "2. Branch")`);
  process.exit(1);
}
