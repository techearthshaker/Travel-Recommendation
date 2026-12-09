import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checklistWorksheet,
  factSection,
  guideWorksheet,
  plainLinks,
} from "../../scripts/fact-check-worksheet.js";

const fact = (extra = {}) => ({
  text: "Open 8:00 to 17:00.",
  source: "https://example.gov",
  verifiedAt: null,
  verifiedBy: null,
  ...extra,
});

test("plainLinks keeps relative link text and absolute links", () => {
  assert.equal(plainLinks("[See prices](../../x/#p)."), "See prices.");
  assert.equal(plainLinks("[Official](https://a.gov)"), "[Official](https://a.gov)");
});

test("factSection shows text, source, status and answer fields", () => {
  const md = factSection("hours", fact(), true);
  assert.match(md, /### Opening hours \(required\)/);
  assert.match(md, /> Open 8:00 to 17:00\./);
  assert.match(md, /Source we used: https:\/\/example\.gov/);
  assert.match(md, /Not yet verified/);
  assert.match(md, /- \[ \] Correct as written/);
  const done = factSection("hours", fact({ verifiedAt: "2026-12-01", verifiedBy: "AB" }), true);
  assert.match(done, /Last verified 2026-12-01 by AB/);
});

test("guideWorksheet lists required facts first and flags missing ones", () => {
  const md = guideWorksheet(
    {
      name: "Test Temple",
      facts: { photo_rule: fact(), hours: fact({ text: ["One.", "Two."] }) },
      faq: [{ q: "When?", a: "Early." }],
      sources: [{ name: "Gov", url: "https://example.gov" }],
    },
    "Site guide",
    "https://example.com/sites/test/",
  );
  assert.ok(md.indexOf("Opening hours") < md.indexOf("Photography"));
  assert.match(md, /> One\.\n>\n> Two\./);
  assert.match(md, /Missing required facts:.*Tickets/);
  assert.match(md, /### Q1\. When\?/);
  assert.match(md, /- Gov: <https:\/\/example\.gov>/);
});

test("checklistWorksheet has one section per item", () => {
  const md = checklistWorksheet(
    {
      title: "Etiquette",
      items: [
        { title: "A.", text: "a" },
        { title: "B.", text: "b" },
      ],
    },
    "https://example.com/checklists/e/",
  );
  assert.match(md, /### 1\. A\./);
  assert.match(md, /### 2\. B\./);
});
