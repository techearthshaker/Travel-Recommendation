import { test, expect } from "@playwright/test";

const config = {
  clickEndpoint: "https://collect.test/click",
  partners: {
    klook: {
      name: "Klook",
      hosts: ["www.klook.com"],
      affiliate: { params: { aid: "T1" }, subIdParam: "sub" },
    },
  },
  offers: { klook: { "angkor-pass": "https://www.klook.com/activity/1/" } },
};

test.beforeEach(async ({ page }) => {
  await page.route("**/go/config.json", (route) => route.fulfill({ json: config }));
  await page.route("https://www.klook.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<title>Klook</title>partner page" }),
  );
});

test("a /go link redirects to the partner with tracking and sends a beacon", async ({ page }) => {
  const beacons = [];
  await page.route("https://collect.test/**", (route) => {
    beacons.push(route.request().postData());
    route.fulfill({ status: 204 });
  });
  await page.goto("/go/?partner=klook&offer=angkor-pass&p=angkor-wat&pos=hero");
  await page.waitForURL(/klook\.com/);
  const url = new URL(page.url());
  expect(url.searchParams.get("aid")).toBe("T1");
  expect(url.searchParams.get("sub")).toBe("angkor-wat_hero");
  await expect.poll(() => beacons.length).toBe(1);
  expect(JSON.parse(beacons[0])).toMatchObject({ partner: "klook", subId: "angkor-wat_hero" });
});

test("an unknown offer stays on our site with a message", async ({ page }) => {
  await page.goto("/go/?partner=klook&offer=gone");
  await expect(page.locator("#goStatus")).toHaveText(
    "Sorry, this Klook offer is no longer available.",
  );
  expect(new URL(page.url()).hostname).toBe("localhost");
});

test("an unknown partner is not followed", async ({ page }) => {
  await page.goto("/go/?partner=evil&offer=https://evil.example");
  await expect(page.locator("#goStatus")).toHaveText("Sorry, we don't recognise this link.");
});
