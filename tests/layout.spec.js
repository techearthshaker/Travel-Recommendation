import { test, expect } from "@playwright/test";

const pages = [
  "/index.html",
  "/about_us.html",
  "/contact_us.html",
  "/privacy.html",
  "/sites/angkor-wat/",
  "/destinations/siem-reap/",
];

for (const path of pages) {
  test(`${path} fits the screen without sideways scrolling`, async ({ page }) => {
    await page.goto(path);
    // Show the contact form too, which is hidden until an endpoint is configured.
    await page.evaluate(() => {
      const form = document.getElementById("contact_form");
      if (form) form.hidden = false;
    });
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
}
