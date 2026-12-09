import { test, expect } from "@playwright/test";

test("form is hidden and a notice is shown while no endpoint is set", async ({ page }) => {
  await page.goto("/contact_us.html");
  await expect(page.locator("#contact_form")).toBeHidden();
  await expect(page.locator("#formUnavailable")).toBeVisible();
});

test.describe("with an endpoint configured", () => {
  const endpoint = "https://forms.example.test/submit";
  let submissions;

  test.beforeEach(async ({ page }) => {
    submissions = [];
    await page.route("**/contact_us.html", async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        'data-endpoint=""',
        `data-endpoint="${endpoint}"`,
      );
      await route.fulfill({ response, body });
    });
    await page.route(endpoint, async (route) => {
      submissions.push(route.request().postDataJSON());
      await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    await page.goto("/contact_us.html");
  });

  test("shows validation errors and does not send", async ({ page }) => {
    await page.click("#submitBtn");
    await expect(page.locator("#formStatus")).toHaveText("Please enter your name.");
    expect(submissions).toHaveLength(0);
  });

  test("sends a valid message and confirms", async ({ page }) => {
    await page.fill("#name", "Test Traveler");
    await page.fill("#email", "traveler@example.com");
    await page.fill("#message", "When is the best time to visit Angkor Wat?");
    await page.click("#submitBtn");
    await expect(page.locator("#formStatus")).toHaveText("Thank you! Your message has been sent.");
    expect(submissions).toEqual([
      {
        name: "Test Traveler",
        email: "traveler@example.com",
        message: "When is the best time to visit Angkor Wat?",
      },
    ]);
  });

  test("ignores submissions with the hidden spam field filled in", async ({ page }) => {
    await page.fill("#name", "Bot");
    await page.fill("#email", "bot@example.com");
    await page.fill("#message", "Buy cheap things now please");
    await page.locator("#website").fill("spam", { force: true });
    await page.click("#submitBtn");
    await page.waitForTimeout(300);
    expect(submissions).toHaveLength(0);
  });
});
