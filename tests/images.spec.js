import { test, expect } from "@playwright/test";
import { readFileSync, existsSync } from "node:fs";

const data = JSON.parse(readFileSync("travel_recommendation_api.json", "utf8"));
const places = [
  ...data.countries.flatMap((country) => country.cities),
  ...data.temples,
  ...data.beaches,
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
  await expect(cards).toHaveCount(data.temples.length);
  await expect(cards.first().locator(".photo-credit")).toContainText(data.temples[0].image.credit);
  await expect(page.locator("#result")).not.toContainText(/^,/);
});
