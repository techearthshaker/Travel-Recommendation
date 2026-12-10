import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import {
  checklistFor,
  guideTitle,
  inline,
  isVerified,
  publishProblems,
  REQUIRED_FACTS,
} from "../../scripts/build-site.js";

const verified = {
  text: "x",
  source: "https://example.org",
  verifiedAt: "2026-12-01",
  verifiedBy: "A",
};

test("a guide is publishable only when every required fact is verified", () => {
  const facts = Object.fromEntries(REQUIRED_FACTS.map((t) => [t, verified]));
  assert.deepEqual(publishProblems({ facts }), []);
  assert.deepEqual(
    publishProblems({ facts: { ...facts, hours: { ...verified, verifiedBy: null } } }),
    ["hours is not verified"],
  );
  assert.equal(isVerified({ ...verified, source: "http://example.org" }), false);
});

test("inline text is escaped, with only bold and safe links allowed", () => {
  assert.equal(inline("<b>x</b>"), "&lt;b&gt;x&lt;/b&gt;");
  assert.equal(inline("**pass**"), "<strong>pass</strong>");
  assert.match(
    inline("[UNESCO](https://whc.unesco.org)"),
    /href="https:\/\/whc.unesco.org" target="_blank" rel="noopener"/,
  );
  assert.equal(inline("[x](javascript:alert(1))"), "[x](javascript:alert(1))");
});

test("every content file names a destination, an image and sources for its facts", () => {
  const sites = readdirSync("content/sites").map((f) =>
    JSON.parse(readFileSync(`content/sites/${f}`, "utf8")),
  );
  const destinations = readdirSync("content/destinations").map((f) => f.replace(".json", ""));
  for (const site of sites) {
    assert.ok(destinations.includes(site.destination), `${site.slug} destination`);
    assert.ok(site.image.alt.length >= 10, `${site.slug} alt text`);
    for (const type of REQUIRED_FACTS) {
      assert.match(site.facts[type]?.source ?? "", /^https:\/\//, `${site.slug} ${type} source`);
    }
  }
});

test("no guide is marked published while its facts are unverified", () => {
  for (const dir of ["content/sites", "content/destinations"]) {
    for (const file of readdirSync(dir)) {
      const item = JSON.parse(readFileSync(`${dir}/${file}`, "utf8"));
      if (item.status === "published") {
        assert.deepEqual(
          publishProblems(item, item.requiredFacts ?? REQUIRED_FACTS),
          [],
          item.slug,
        );
      }
    }
  }
});

test("site pages carry structured data and draft pages are not indexed", () => {
  const html = readFileSync("sites/angkor-wat/index.html", "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(
    (m) => JSON.parse(m[1]),
  );
  assert.deepEqual(
    blocks.map((b) => b["@type"]),
    ["TouristAttraction", "BreadcrumbList", "FAQPage"],
  );
  assert.equal(blocks[0].geo.latitude, 13.4125);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(html, /Not yet verified/);
});

test("guide titles stay within 70 characters", () => {
  assert.equal(guideTitle("Bayon"), "Bayon: hours, tickets, dress code and tips | Threshold");
  assert.equal(
    guideTitle("Wat Phra Kaew and the Grand Palace"),
    "Wat Phra Kaew and the Grand Palace: visitor guide | Threshold",
  );
});

test("each guide links to the right etiquette checklist", () => {
  assert.equal(checklistFor({ tradition: "buddhist" }), "buddhist-etiquette");
  assert.equal(checklistFor({ tradition: "shinto" }), "japan-shrine-temple-etiquette");
  // Japanese Buddhist temples use the Japan checklist, not the Southeast Asia one.
  assert.equal(
    checklistFor({ tradition: "buddhist", checklist: "japan-shrine-temple-etiquette" }),
    "japan-shrine-temple-etiquette",
  );
  const html = readFileSync("sites/kinkaku-ji/index.html", "utf8");
  assert.match(html, /checklists\/japan-shrine-temple-etiquette\//);
  assert.doesNotMatch(html, /checklists\/buddhist-etiquette\//);
});
