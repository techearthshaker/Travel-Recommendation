import { test, expect } from "@playwright/test";

test("sitemap.xml and robots.txt are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain("<urlset");
  // Every guide is still a draft, so none is listed yet.
  expect(xml).not.toContain("/sites/");

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toMatch(/Sitemap: .*\/sitemap\.xml/);
});
