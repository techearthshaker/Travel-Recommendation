import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveGoLink, sendClick, subId } from "../../go/go.js";

const config = {
  clickEndpoint: null,
  partners: {
    klook: {
      name: "Klook",
      hosts: ["www.klook.com"],
      affiliate: { params: { aid: "TEST-ID" }, subIdParam: "aff_adid" },
    },
    viator: { name: "Viator", hosts: ["www.viator.com"], affiliate: null },
  },
  offers: {
    klook: {
      "angkor-pass": "https://www.klook.com/activity/1/",
      "evil-host": "https://evil.example/activity/1/",
      "plain-http": "http://www.klook.com/activity/1/",
    },
    viator: { "angkor-tour": "https://www.viator.com/tours/1" },
  },
};
const go = (query) => resolveGoLink(config, new URLSearchParams(query));

test("a known offer gets the affiliate ID and a sub-ID", () => {
  const result = go("partner=klook&offer=angkor-pass&p=angkor-wat&pos=hero");
  const url = new URL(result.url);
  assert.equal(url.hostname, "www.klook.com");
  assert.equal(url.searchParams.get("aid"), "TEST-ID");
  assert.equal(url.searchParams.get("aff_adid"), "angkor-wat_hero");
  assert.deepEqual(result.click, {
    partner: "klook",
    offer: "angkor-pass",
    page: "angkor-wat",
    position: "hero",
    subId: "angkor-wat_hero",
  });
});

test("a partner without an affiliate account links plainly", () => {
  assert.equal(go("partner=viator&offer=angkor-tour").url, "https://www.viator.com/tours/1");
});

test("unknown partners and offers are refused", () => {
  assert.equal(go("partner=nope&offer=x").error, "unknown-partner");
  assert.equal(go("partner=constructor&offer=x").error, "unknown-partner");
  assert.equal(go("partner=klook&offer=missing").error, "unknown-offer");
  assert.equal(go("partner=klook&offer=__proto__").error, "unknown-offer");
});

test("a URL in the query string is never followed", () => {
  const result = go("partner=klook&offer=https://evil.example&url=https://evil.example");
  assert.equal(result.error, "unknown-offer");
});

test("config entries off the partner's hosts or without https are refused", () => {
  assert.equal(go("partner=klook&offer=evil-host").error, "bad-config");
  assert.equal(go("partner=klook&offer=plain-http").error, "bad-config");
});

test("sub-IDs are cleaned and bounded", () => {
  assert.equal(subId("Angkor Wat <script>", "Card #3"), "angkor-wat-script_card-3");
  assert.equal(subId(null, undefined), "unknown_none");
  assert.ok(subId("x".repeat(500), "y".repeat(500)).length <= 61);
});

test("no click beacon is sent until an endpoint is configured", () => {
  const sent = [];
  const beacon = (url, body) => sent.push([url, body]);
  assert.equal(sendClick(null, { partner: "klook" }, beacon), false);
  sendClick("https://collect.example/click", { partner: "klook" }, beacon);
  assert.equal(sent.length, 1);
  assert.equal(JSON.parse(sent[0][1]).partner, "klook");
});

test("the shipped config is valid and holds no invented affiliate IDs", async () => {
  const { readFile } = await import("node:fs/promises");
  const shipped = JSON.parse(await readFile("go/config.json", "utf8"));
  for (const [key, partner] of Object.entries(shipped.partners)) {
    assert.match(key, /^[a-z0-9-]+$/);
    assert.ok(partner.hosts.length > 0, `${key} has hosts`);
    assert.equal(
      partner.affiliate,
      null,
      `${key} affiliate stays null until the account is approved`,
    );
  }
  for (const [key, offers] of Object.entries(shipped.offers)) {
    for (const target of Object.values(offers)) {
      assert.ok(shipped.partners[key].hosts.includes(new URL(target).hostname));
    }
  }
});
