import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STATIC_PAGES, buildRobots, buildSitemap, lastVerified } from "../../scripts/build-site.js";

const fact = (verifiedAt) => ({ text: "x", source: "https://a.gov", verifiedAt, verifiedBy: "A" });
const ctx = {
  siteUrl: "https://example.com/base",
  sites: [
    { slug: "live", status: "published", facts: { a: fact("2026-11-02"), b: fact("2026-12-01") } },
    { slug: "draft", status: "draft", facts: {} },
  ],
  destinations: [{ slug: "city&co", status: "published", facts: { a: fact(null) } }],
  checklists: [{ slug: "list", status: "draft" }],
};

test("lastVerified picks the newest verified date", () => {
  assert.equal(lastVerified(ctx.sites[0]), "2026-12-01");
  assert.equal(lastVerified(ctx.destinations[0]), null);
});

test("the sitemap lists static pages and published pages only", () => {
  const xml = buildSitemap(ctx);
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
  for (const page of STATIC_PAGES) {
    assert.ok(xml.includes(`<loc>https://example.com/base/${page}</loc>`), page);
  }
  assert.match(
    xml,
    /<loc>https:\/\/example.com\/base\/sites\/live\/<\/loc>\n {4}<lastmod>2026-12-01<\/lastmod>/,
  );
  assert.ok(!xml.includes("sites/draft/"));
  assert.ok(!xml.includes("checklists/list/"));
  assert.ok(xml.includes("destinations/city&amp;co/</loc>\n  </url>"), "escaped, no lastmod");
});

test("robots.txt blocks the partner redirect and points to the sitemap", () => {
  assert.equal(
    buildRobots(ctx),
    "User-agent: *\nDisallow: /base/go/\n\nSitemap: https://example.com/base/sitemap.xml\n",
  );
  assert.match(buildRobots({ siteUrl: "https://threshold.example" }), /Disallow: \/go\//);
});

test("every static page in the sitemap exists", () => {
  for (const page of STATIC_PAGES) readFileSync(page || "index.html");
});
