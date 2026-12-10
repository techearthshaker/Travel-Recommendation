import { test, expect } from "@playwright/test";

// Guards for the Core Web Vitals and Lighthouse pass (PRD roadmap week 6). See docs/performance.md.
const PAGES = [
  "/",
  "/about_us.html",
  "/contact_us.html",
  "/privacy.html",
  "/sites/angkor-wat/",
  "/destinations/bangkok/",
  "/checklists/buddhist-etiquette/",
];

for (const path of PAGES) {
  test(`${path} loads nothing from other sites and has the basics`, async ({ page, baseURL }) => {
    const origin = new URL(baseURL).origin;
    const external = [];
    page.on("request", (req) => {
      if (!req.url().startsWith(origin) && !req.url().startsWith("data:")) external.push(req.url());
    });
    await page.goto(path, { waitUntil: "networkidle" });
    expect(external, "third-party requests slow the page and share visitors' data").toEqual([]);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", /favicon\.svg$/);
  });
}

test("the main guide photo is not lazy-loaded", async ({ page }) => {
  await page.goto("/sites/angkor-wat/");
  const img = page.locator(".guide-photo img").first();
  await expect(img).toHaveAttribute("fetchpriority", "high");
  await expect(img).not.toHaveAttribute("loading", "lazy");
});
