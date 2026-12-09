import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync, existsSync } from "node:fs";

const data = JSON.parse(readFileSync("travel_recommendation_api.json", "utf8"));
const content = (dir) =>
  readdirSync(dir).map((f) => JSON.parse(readFileSync(`${dir}/${f}`, "utf8")));
const places = [
  ...data.countries.flatMap((country) => country.cities),
  ...data.temples,
  ...data.beaches,
  ...content("content/sites"),
  ...content("content/destinations"),
];

test.describe("image licensing", () => {
  for (const place of places) {
    test(`${place.name} uses a local, credited image`, () => {
      const { image } = place;
      expect(image, "image object").toBeTruthy();
      expect(image.src, "no hot-linked images").toMatch(/^images\/[\w-]+\.jpg$/);
      expect(existsSync(image.src), `${image.src} exists`).toBe(true);
      expect(image.alt.length, "alt text").toBeGreaterThan(10);
      expect(image.credit, "author").toBeTruthy();
      expect(image.license, "license").toMatch(/^(CC0|CC BY(-SA)? [\d.]+|Public domain)$/);
      expect(image.sourceUrl, "source link").toMatch(/^https:\/\//);
    });
  }
});

test("result cards show photo credits", async ({ page }) => {
  await page.goto("/index.html");
  await page.fill("#searchInput", "temples");
  await page.click("#searchBtn");
  const cards = page.locator("#result .card");
  await expect(cards.first()).toBeVisible();
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(data.temples.length);
  // Every card with a photo credits it (checklist cards have no photo).
  const withPhotos = await cards.filter({ has: page.locator("img") }).count();
  expect(withPhotos).toBeGreaterThanOrEqual(data.temples.length);
  await expect(cards.locator(".photo-credit")).toHaveCount(withPhotos);
  await expect(page.locator("#result")).toContainText(data.temples[1].image.credit);
  await expect(page.locator("#result")).not.toContainText(/^,/);
});
