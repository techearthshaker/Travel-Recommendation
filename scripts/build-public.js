// Copies only the files the live site needs into public/, which Vercel serves.
// An allow-list, so docs, tests, the database and node_modules are never published.
import { cpSync, existsSync, readdirSync, rmSync, mkdirSync } from "node:fs";

export const PUBLIC_DIRS = ["images", "fonts", "go", "sites", "destinations", "checklists"];
export const PUBLIC_FILE = /\.(html|css|js|json|png|ico|svg|txt|xml|webmanifest)$/;
const EXCLUDE = new Set([
  "package.json",
  "package-lock.json",
  "vercel.json",
  "eslint.config.js",
  "playwright.config.js",
  "travel_recommendation_api.json",
]);

export function publicFiles(root = ".") {
  const files = readdirSync(root, { withFileTypes: true })
    .filter(
      (e) =>
        e.isFile() && !e.name.startsWith(".") && PUBLIC_FILE.test(e.name) && !EXCLUDE.has(e.name),
    )
    .map((e) => e.name);
  return [...files, ...PUBLIC_DIRS.filter((d) => existsSync(`${root}/${d}`))];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  rmSync("public", { recursive: true, force: true });
  mkdirSync("public");
  const items = publicFiles();
  for (const item of items) cpSync(item, `public/${item}`, { recursive: true });
  console.log(`Copied ${items.length} items to public/: ${items.join(", ")}`);
}
