import { test, expect } from "@playwright/test";

const pages = [
  "/index.html",
  "/about_us.html",
  "/contact_us.html",
  "/privacy.html",
  "/terms.html",
  "/disclosure.html",
];
const policies = [
  ["Privacy", "/privacy.html", "Privacy policy"],
  ["Terms", "/terms.html", "Terms of use"],
  ["Affiliate disclosure", "/disclosure.html", "Affiliate disclosure"],
];

for (const path of pages) {
  test(`${path} links to every policy from its footer`, async ({ page }) => {
    await page.goto(path);
    const footer = page.locator("footer.site-footer");
    for (const [label, href] of policies) {
      await expect(footer.getByRole("link", { name: label })).toHaveAttribute("href", `.${href}`);
    }
  });
}

for (const [, href, heading] of policies) {
  test(`${href} loads with a dated heading`, async ({ page }) => {
    await page.goto(href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.locator(".legal-updated")).toContainText("Last updated");
  });
}
