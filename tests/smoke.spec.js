import { test, expect } from "@playwright/test";

const pages = [
  { path: "/index.html", heading: /EXPLORE/ },
  { path: "/about_us.html", heading: /ABOUT US/ },
  { path: "/contact_us.html", heading: /CONTACT US/i },
];

for (const { path, heading } of pages) {
  test(`${path} loads without console errors`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    const response = await page.goto(path);
    expect(response.status()).toBe(200);
    await expect(page.locator("h1").first()).toHaveText(heading);
    expect(errors).toEqual([]);
  });
}

test("searching 'temples' shows recommendation cards", async ({ page }) => {
  await page.goto("/index.html");
  await page.fill("#searchInput", "temples");
  await page.click("#searchBtn");
  await expect(page.locator("#result .card").first()).toBeVisible();
});

test("clear button empties the search box", async ({ page }) => {
  await page.goto("/index.html");
  await page.fill("#searchInput", "beach");
  await page.click("#clearBtn");
  await expect(page.locator("#searchInput")).toHaveValue("");
});
