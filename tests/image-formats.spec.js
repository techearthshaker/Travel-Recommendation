import { test, expect } from "@playwright/test";

test("guide photos are served as AVIF to browsers that support it", async ({ page }) => {
  await page.goto("/sites/bayon/");
  const photo = page.locator(".guide-photo img");
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((img) => img.currentSrc))
    .toMatch(/\/images\/opt\/bayon-\d+\.avif$/);
  expect(await photo.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
});

test("hub cards and home results use optimised copies", async ({ page }) => {
  await page.goto("/destinations/siem-reap/");
  await expect(page.locator(".site-card picture source[type='image/avif']").first()).toBeAttached();

  await page.goto("/");
  await page.fill("#searchInput", "bayon");
  await page.click("#searchBtn");
  const img = page.locator(".card img").first();
  await expect(img).toBeVisible();
  await expect.poll(() => img.evaluate((el) => el.currentSrc)).toMatch(/\.avif$/);
});
