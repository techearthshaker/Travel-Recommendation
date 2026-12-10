import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

// Crawls the whole site from the home page and every page in the search index (draft guides are
// reached only through search), following every internal link, and checks that
// every page, link target and asset loads, and that each page passes axe's WCAG 2.1 A/AA rules.
// Runs once (desktop): the pages are the same on mobile.

const ORIGIN = "http://localhost:8080";
const SKIP = [/^mailto:/, /^tel:/, /^javascript:/];

const internal = (href, base) => {
  if (!href || SKIP.some((re) => re.test(href))) return null;
  const url = new URL(href, base);
  if (url.origin !== ORIGIN) return null;
  url.hash = "";
  return url;
};

test.describe("site audit", () => {
  test.skip(({ isMobile }) => isMobile, "pages are the same on mobile");
  test.setTimeout(180_000);

  test("every page and asset loads, and every page passes axe", async ({ page, request }) => {
    const index = JSON.parse(readFileSync("search-index.json", "utf8"));
    const queue = ["/", ...index.filter((e) => e.url).map((e) => `/${e.url}`)];
    const seen = new Set(queue);
    const checked = new Map();
    const broken = [];
    const violations = [];
    const consoleErrors = [];
    page.on("pageerror", (e) => consoleErrors.push(`${page.url()}: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") consoleErrors.push(`${page.url()}: ${m.text()}`);
    });

    const check = async (path, from) => {
      if (!checked.has(path)) checked.set(path, (await request.get(path)).status());
      const status = checked.get(path);
      if (status >= 400) broken.push(`${path} (${status}), linked from ${from}`);
      return status;
    };

    while (queue.length) {
      const path = queue.shift();
      const response = await page.goto(path);
      if (!response.ok()) {
        broken.push(`${path} (${response.status()})`);
        continue;
      }
      if (!response.headers()["content-type"]?.includes("text/html")) continue;

      const refs = await page.evaluate(() => {
        const attr = (sel, name) =>
          [...document.querySelectorAll(sel)].map((e) => e.getAttribute(name));
        const srcsets = [...document.querySelectorAll("[srcset]")].flatMap((e) =>
          e
            .getAttribute("srcset")
            .split(",")
            .map((s) => s.trim().split(/\s+/)[0]),
        );
        return {
          links: attr("a[href]", "href"),
          assets: [
            ...attr("img[src]", "src"),
            ...attr("script[src]", "src"),
            ...attr("link[href]", "href"),
            ...srcsets,
          ],
          anchors: attr("a[href^='#']", "href"),
          ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
        };
      });

      for (const anchor of refs.anchors) {
        const id = decodeURIComponent(anchor.slice(1));
        if (id && !refs.ids.includes(id))
          broken.push(`${path}: in-page link ${anchor} has no target`);
      }
      for (const href of refs.assets) {
        const url = internal(href, ORIGIN + path);
        if (url) await check(url.pathname + url.search, path);
      }
      for (const href of refs.links) {
        const url = internal(href, ORIGIN + path);
        if (!url) continue;
        const next = url.pathname + url.search;
        if ((await check(next, path)) >= 400 || seen.has(next)) continue;
        seen.add(next);
        if (url.pathname.endsWith("/") || url.pathname.endsWith(".html")) queue.push(next);
      }

      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      for (const v of axe.violations) {
        violations.push(
          `${path}: ${v.id} (${v.impact}) ${v.help}: ${v.nodes
            .slice(0, 3)
            .map((n) => n.target.join(" "))
            .join(" | ")}`,
        );
      }
    }

    expect(seen.size, "the crawl reaches the guides").toBeGreaterThan(20);
    expect(broken, "broken links and assets").toEqual([]);
    expect(violations, "accessibility violations").toEqual([]);
    expect(consoleErrors, "JavaScript errors").toEqual([]);
  });
});
