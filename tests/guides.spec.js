import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";

const sites = readdirSync("content/sites").map((f) =>
  JSON.parse(readFileSync(`content/sites/${f}`, "utf8")),
);

const guides = sites.map((s) => s.slug);

for (const slug of guides) {
  test(`/sites/${slug}/ has every guide section and no console errors`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    const response = await page.goto(`/sites/${slug}/`);
    expect(response.status()).toBe(200);
    for (const id of [
      "overview",
      "hours",
      "ticket-price",
      "dress-code",
      "best-time",
      "time-needed",
      "getting-there",
      "etiquette",
      "nearby",
      "tours",
      "faq",
    ]) {
      await expect(page.locator(`#${id}`), `section #${id}`).toBeVisible();
    }
    await expect(page.locator(".guide-photo img")).toHaveJSProperty("complete", true);
    expect(
      await page.locator(".guide-photo img").evaluate((img) => img.naturalWidth),
    ).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  });
}

test("draft guides are labelled and every fact says it is not verified yet", async ({ page }) => {
  await page.goto("/sites/angkor-wat/");
  await expect(page.locator(".draft-banner")).toContainText("has not been fact-checked");
  const facts = page.locator(".fact");
  const unverified = page.locator(".fact .fact-unverified");
  await expect(unverified).toHaveCount(await facts.count());
});

test("guide links lead to the hub and to nearby guides", async ({ page }) => {
  await page.goto("/sites/bayon/");
  await page.locator("#nearby").getByRole("link", { name: "Ta Prohm" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ta Prohm");
  await page.locator(".breadcrumbs").getByRole("link", { name: "Siem Reap" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Visiting Angkor from Siem Reap",
  );
});

test("the hub lists every site, filters by tradition and maps them", async ({ page }) => {
  await page.goto("/destinations/siem-reap/");
  const cards = page.locator(".site-card");
  const hub = sites.filter((s) => s.destination === "siem-reap");
  const hindu = hub
    .filter((s) => s.tradition === "hindu")
    .map((s) => s.name)
    .sort();
  await expect(cards).toHaveCount(hub.length);
  await page.getByRole("button", { name: "Hindu", exact: true }).click();
  await expect(page.locator(".site-card:visible")).toHaveCount(hindu.length);
  expect((await page.locator(".site-card:visible h3").allTextContents()).sort()).toEqual(hindu);
  await page.getByRole("button", { name: "All" }).click();
  await expect(page.locator(".site-card:visible")).toHaveCount(hub.length);
  await expect(page.locator(".site-map circle")).toHaveCount(hub.length);
});

test("home search finds guides with a typo and links to them", async ({ page }) => {
  await page.goto("/index.html");
  await page.fill("#searchInput", "ankor wat");
  await page.press("#searchInput", "Enter");
  const first = page.locator("#result .card").first();
  await expect(first.locator("h3")).toContainText("Angkor Wat");
  await first.getByRole("link", { name: "Read the guide" }).click();
  await expect(page).toHaveURL(/\/sites\/angkor-wat\/$/);
});

test("home search explains when nothing matches", async ({ page }) => {
  await page.goto("/index.html");
  await page.fill("#searchInput", "zzzzqq");
  await page.click("#searchBtn");
  await expect(page.locator("#result")).toContainText("No results");
});
