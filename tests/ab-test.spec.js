import { test, expect } from "@playwright/test";
import { loadContext, renderSite } from "../scripts/build-site.js";

// The booking module only appears for tours with partner offers, and there are none yet, so these
// tests render the Angkor Wat guide with a test offer and serve it in place of the real page.
const ctx = {
  ...loadContext(),
  experiments: { bookingPosition: { enabled: true } },
  offers: { getyourguide: { "angkor-sunrise-small-circuit": "https://www.getyourguide.com/x" } },
};
const html = renderSite(
  ctx.sites.find((s) => s.slug === "angkor-wat"),
  ctx,
);

async function openGuide(page, random) {
  await page.route("**/sites/angkor-wat/", (route) =>
    route.fulfill({ contentType: "text/html", body: html }),
  );
  await page.addInitScript((value) => {
    Math.random = () => value;
    window.tracked = [];
    window.addEventListener("threshold:track", (e) => window.tracked.push(e.detail));
    // Keep the click on this page so the event can be checked.
    document.addEventListener("click", (e) => e.preventDefault());
  }, random);
  await page.goto("/sites/angkor-wat/");
}

for (const [variant, random, other] of [
  ["above", 0.1, "below"],
  ["below", 0.9, "above"],
]) {
  test(`variant "${variant}" shows one module and reports what happened`, async ({ page }) => {
    await openGuide(page, random);
    await expect(page.locator(`#book-${variant}`)).toBeVisible();
    await expect(page.locator(`#book-${other}`)).toBeHidden();

    await page.locator(`#book-${variant}`).scrollIntoViewIfNeeded();
    await page.locator(`#book-${variant} a[rel~='sponsored']`).first().click();
    await expect
      .poll(() => page.evaluate(() => window.tracked.map((t) => t.name)))
      .toEqual(["experiment_assigned", "experiment_view", "booking_click"]);
    const click = await page.evaluate(() => window.tracked.at(-1));
    expect(click).toMatchObject({
      experiment: "booking-position",
      variant,
      page: "/sites/angkor-wat/",
      pos: `book-1-${variant}`,
    });
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("readers get the control: the module below the hours", async ({ page }) => {
    await page.route("**/sites/angkor-wat/", (route) =>
      route.fulfill({ contentType: "text/html", body: html }),
    );
    await page.goto("/sites/angkor-wat/");
    await expect(page.locator("#book-below")).toBeVisible();
    await expect(page.locator("#book-above")).toBeHidden();
  });
});
