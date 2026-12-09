import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { search, searchTokens, withinOneEdit } from "../../search.js";

const index = JSON.parse(readFileSync("search-index.json", "utf8"));
const names = (query) => search(index, query).map((e) => e.name);

test("PRD B1 example queries return relevant results", () => {
  assert.ok(names("Tokyo").includes("Tokyo, Japan"));
  assert.deepEqual(names("japan").sort(), ["Kyoto, Japan", "Tokyo, Japan"]);
  assert.deepEqual(names("temples in kyoto"), ["Kyoto, Japan"]);
  const angkor = names("angkor");
  for (const name of [
    "Angkor Wat",
    "Bayon",
    "Ta Prohm",
    "Banteay Srei",
    "Visiting Angkor from Siem Reap",
  ]) {
    assert.ok(angkor.includes(name), `"angkor" finds ${name}`);
  }
  assert.equal(angkor[0], "Angkor Wat");
});

test("one typo per word is tolerated", () => {
  assert.equal(names("ankor wat")[0], "Angkor Wat");
  assert.equal(names("angkro wat")[0], "Angkor Wat");
  assert.ok(names("tokio").includes("Tokyo, Japan"));
  assert.ok(names("bayonn").includes("Bayon"));
});

test("two typos in a short word do not match", () => {
  assert.deepEqual(names("bxyxn"), []);
});

test("legacy keyword searches still work", () => {
  assert.ok(names("beaches").includes("Bora Bora, French Polynesia"));
  assert.ok(names("temples").includes("Taj Mahal, India"));
  assert.ok(names("temples").includes("Angkor Wat"));
  assert.ok(names("countries").length >= 6);
});

test("traditions and alternative names are searchable", () => {
  assert.ok(names("hindu").includes("Banteay Srei"));
  assert.ok(names("tomb raider").includes("Ta Prohm"));
  assert.ok(names("pink temple").includes("Banteay Srei"));
});

test("searches are fast enough", () => {
  const start = performance.now();
  for (let i = 0; i < 100; i++) search(index, "temples in kyoto");
  assert.ok((performance.now() - start) / 100 < 30);
});

test("tokens drop filler words and fold plurals and accents", () => {
  assert.deepEqual(searchTokens("The temples in Kyōto"), ["temple", "kyoto"]);
  assert.deepEqual(searchTokens(""), []);
});

test("edit distance of one covers swaps, insertions, deletions and substitutions", () => {
  assert.ok(withinOneEdit("angkor", "angkro"));
  assert.ok(withinOneEdit("angkor", "ankor"));
  assert.ok(withinOneEdit("angkor", "angkorr"));
  assert.ok(withinOneEdit("angkor", "angkar"));
  assert.ok(!withinOneEdit("angkor", "ankro"));
});
