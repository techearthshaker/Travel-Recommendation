import { test, expect } from "@playwright/test";

test("the Buddhist etiquette checklist is printable, under 15 items, with icons", async ({
  page,
}) => {
  await page.goto("/checklists/buddhist-etiquette/");
  const items = page.locator(".checklist li");
  const count = await items.count();
  expect(count).toBeGreaterThan(5);
  expect(count).toBeLessThanOrEqual(15);
  await expect(page.locator(".checklist-icon")).toHaveCount(count);

  await page.evaluate(() => {
    window.printed = 0;
    window.print = () => window.printed++;
  });
  await page.getByRole("button", { name: "Print this checklist" }).click();
  expect(await page.evaluate(() => window.printed)).toBe(1);

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".navbar")).toBeHidden();
  await expect(page.locator(".checklist")).toBeVisible();
});

test("Buddhist guides link to the checklist; the Hindu guide does not", async ({ page }) => {
  for (const slug of ["angkor-wat", "bayon", "ta-prohm"]) {
    await page.goto(`/sites/${slug}/`);
    await expect(page.locator("#etiquette .checklist-link a")).toHaveAttribute(
      "href",
      "../../checklists/buddhist-etiquette/",
    );
  }
  await page.goto("/sites/banteay-srei/");
  await expect(page.locator(".checklist-link")).toHaveCount(0);
});

test("the signup box stays hidden until an email endpoint is configured", async ({ page }) => {
  await page.goto("/sites/bayon/");
  await expect(page.locator(".signup")).toBeHidden();
});

test.describe("with an email endpoint configured", () => {
  const endpoint = "https://forms.example.test/subscribe";
  let posts;

  test.beforeEach(async ({ page }) => {
    posts = [];
    await page.route("**/sites/bayon/", async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        'data-endpoint=""',
        `data-endpoint="${endpoint}"`,
      );
      await route.fulfill({ response, body });
    });
    await page.route(endpoint, async (route) => {
      posts.push(route.request().postData());
      await route.fulfill({ status: 200, body: "" });
    });
    await page.goto("/sites/bayon/");
    await page.evaluate(() => {
      window.tracked = [];
      window.addEventListener("threshold:track", (e) => window.tracked.push(e.detail));
    });
  });

  test("a valid address is sent and the reader is told to confirm", async ({ page }) => {
    await page.fill("#signup-email", "traveler@example.com");
    await page.getByRole("button", { name: "Sign up" }).click();
    await expect(page.locator(".signup-status")).toContainText("check your inbox");
    expect(posts).toEqual(["email_address=traveler%40example.com"]);
    expect(await page.evaluate(() => window.tracked)).toEqual([
      { name: "email_signup", source: "site:bayon" },
    ]);
  });

  test("an invalid address is rejected without sending", async ({ page }) => {
    await page.fill("#signup-email", "not-an-email");
    await page.getByRole("button", { name: "Sign up" }).click();
    await expect(page.locator(".signup-status")).toHaveText("Please enter a valid email address.");
    expect(posts).toEqual([]);
  });

  test("the spam trap silently drops bots", async ({ page }) => {
    await page.fill("#signup-email", "bot@example.com");
    await page.evaluate(() => {
      document.getElementById("signup-website").value = "spam";
    });
    await page.getByRole("button", { name: "Sign up" }).click();
    await page.waitForTimeout(300);
    expect(posts).toEqual([]);
  });
});
