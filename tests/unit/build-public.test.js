import { test } from "node:test";
import assert from "node:assert/strict";
import { publicFiles } from "../../scripts/build-public.js";

test("only site files are published, never docs, config, tests or dependencies", () => {
  const files = publicFiles();
  for (const needed of [
    "index.html",
    "travel_recommendation.css",
    "search-index.json",
    "sites",
    "go",
  ]) {
    assert.ok(files.includes(needed), `${needed} is published`);
  }
  for (const secret of [
    "package.json",
    "vercel.json",
    "node_modules",
    "docs",
    "db",
    "tests",
    "content",
    "scripts",
    ".htmlvalidate.json",
    "README.md",
  ]) {
    assert.ok(!files.includes(secret), `${secret} is not published`);
  }
});
