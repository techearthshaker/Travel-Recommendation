import { test } from "node:test";
import assert from "node:assert/strict";
import { bookModule, renderChecklist, signupBox } from "../../scripts/build-site.js";

const site = {
  slug: "angkor-wat",
  tours: [
    {
      partner: "klook",
      offer: "a",
      label: "Sunrise tour",
      priceFrom: "35",
      currency: "USD",
      duration: "Half day",
    },
    { partner: "klook", offer: "missing", label: "Not in config" },
    { partner: "viator", offer: "b", label: "Small circuit" },
    { partner: "viator", offer: "c", label: "Grand circuit" },
    { partner: "viator", offer: "d", label: "Fourth tour" },
  ],
};
const offers = {
  klook: { a: "https://www.klook.com/a" },
  viator: {
    b: "https://www.viator.com/b",
    c: "https://www.viator.com/c",
    d: "https://www.viator.com/d",
  },
};

test("Book this visit shows the top three tours that have offers, all through /go", () => {
  const html = bookModule(site, offers);
  const links = [...html.matchAll(/href="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((h) => h.includes("/go/"));
  assert.deepEqual(links, [
    "../../go/?partner=klook&amp;offer=a&amp;p=angkor-wat&amp;pos=book-1",
    "../../go/?partner=viator&amp;offer=b&amp;p=angkor-wat&amp;pos=book-2",
    "../../go/?partner=viator&amp;offer=c&amp;p=angkor-wat&amp;pos=book-3",
  ]);
  assert.match(html, /rel="sponsored noopener"/);
  assert.match(html, /From USD 35/);
  assert.match(html, /How we make money/);
  assert.doesNotMatch(html, /Not in config|Fourth tour/);
});

test("Book this visit is left out when no tour has an offer", () => {
  assert.equal(bookModule(site, {}), "");
  assert.equal(bookModule({ slug: "x" }, offers), "");
});

test("the signup box is hidden, carries its endpoint and source, and links the privacy policy", () => {
  const html = signupBox(
    { endpoint: "https://forms.example/sub", emailField: "email_address", title: "T", pitch: "P" },
    "../../",
    "site:bayon",
  );
  assert.match(html, /<aside class="signup"[^>]*hidden>/);
  assert.match(html, /data-endpoint="https:\/\/forms.example\/sub"/);
  assert.match(html, /data-email-field="email_address"/);
  assert.match(html, /data-source="site:bayon"/);
  assert.match(html, /href="..\/..\/privacy.html"/);
  assert.match(signupBox({ endpoint: null, title: "T", pitch: "P" }, "", "x"), /data-endpoint=""/);
});

test("a checklist has at most 15 items", () => {
  const ctx = { siteUrl: "https://example.org", sites: [], email: { title: "T", pitch: "P" } };
  const items = Array.from({ length: 16 }, (_, i) => ({
    icon: "•",
    title: `Item ${i}`,
    text: "x",
  }));
  assert.throws(
    () => renderChecklist({ slug: "c", title: "C", summary: "S", items, why: [] }, ctx),
    /at most 15 items/,
  );
});
