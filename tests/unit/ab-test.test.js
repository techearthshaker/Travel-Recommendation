import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BOOKING_AB_SCRIPT,
  bookModule,
  loadContext,
  renderSite,
} from "../../scripts/build-site.js";

const offers = {
  getyourguide: { "angkor-sunrise-small-circuit": "https://www.getyourguide.com/x" },
};

function render(experiments, withOffers = true) {
  const ctx = { ...loadContext(), experiments, offers: withOffers ? offers : {} };
  return renderSite(
    ctx.sites.find((s) => s.slug === "angkor-wat"),
    ctx,
  );
}

test("a slot gives the module unique IDs and tags its links with the variant", () => {
  const site = { slug: "x", tours: [{ partner: "p", offer: "o", label: "Tour" }] };
  const html = bookModule(site, { p: { o: "https://a.example/" } }, { slot: "above" });
  assert.match(html, /id="book-above"/);
  assert.match(html, /aria-labelledby="book-above-title"/);
  assert.match(html, /data-ab-slot="above"/);
  assert.match(html, /pos=book-1-above"/);
  assert.match(bookModule(site, { p: { o: "https://a.example/" } }), /id="book".*pos=book-1"/s);
});

test("with the test on, a guide has both slots, the head script and ab.js", () => {
  const html = render({ bookingPosition: { enabled: true } });
  assert.ok(html.includes(`<script>${BOOKING_AB_SCRIPT}</script>`));
  assert.ok(html.indexOf('id="book-above"') < html.indexOf('id="hours"'), "above is before hours");
  assert.ok(html.indexOf('id="book-below"') > html.indexOf('id="hours"'), "below is after hours");
  assert.match(html, /<script src="..\/..\/ab.js"><\/script>/);
});

test("with the test off, or no offers, the guide is unchanged", () => {
  for (const html of [
    render({ bookingPosition: { enabled: false } }),
    render({ bookingPosition: { enabled: true } }, false),
  ]) {
    assert.ok(!html.includes("bookingPosition"));
    assert.ok(!html.includes("data-ab-slot"));
    assert.ok(!html.includes("ab.js"));
  }
  assert.match(render({}), /id="book".*pos=book-1"/s);
});
