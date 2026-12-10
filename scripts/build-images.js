// Makes smaller AVIF and WebP copies of every photo in images/ (PRD: image pipeline, Core Web
// Vitals). The original JPEG stays as the fallback for old browsers.
//   images/<name>.jpg -> images/opt/<name>-<width>.avif and .webp
//   images/opt/manifest.json records each photo's size and the widths made for it.
//
// Usage: node scripts/build-images.js          make missing copies, remove unused ones
//        node scripts/build-images.js --force  remake every copy
//        node scripts/build-images.js --check  fail if a copy or manifest entry is missing
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { format } from "prettier";

export const SOURCE_DIR = "images";
export const OUT_DIR = "images/opt";
export const MANIFEST = `${OUT_DIR}/manifest.json`;
export const WIDTHS = [480, 960, 1280];
export const FORMATS = {
  avif: { quality: 50, effort: 6 },
  webp: { quality: 72, effort: 5 },
};

// Widths to make for a photo: never larger than the original. The original width is added when
// it is well above the largest standard width that fits (a 1200px photo gets 480, 960 and 1200).
export function variantWidths(width) {
  const widths = WIDTHS.filter((w) => w <= width);
  const largest = widths.at(-1) ?? 0;
  return width - largest >= 160 ? [...widths, width] : widths;
}

const baseName = (src) => src.replace(/^.*\//, "").replace(/\.[^.]+$/, "");
export const variantPath = (src, width, ext) => `${OUT_DIR}/${baseName(src)}-${width}.${ext}`;

// The srcset for one format, e.g. "images/opt/bayon-480.avif 480w, images/opt/bayon-960.avif 960w".
export function srcset(src, entry, ext, prefix = "") {
  return entry.widths.map((w) => `${prefix}${variantPath(src, w, ext)} ${w}w`).join(", ");
}

export const loadManifest = () =>
  existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};

const sources = () =>
  readdirSync(SOURCE_DIR)
    .filter((f) => /\.jpe?g$/i.test(f))
    .sort()
    .map((f) => `${SOURCE_DIR}/${f}`);

export function expectedFiles(manifest) {
  return Object.entries(manifest).flatMap(([src, entry]) =>
    entry.widths.flatMap((w) => Object.keys(FORMATS).map((ext) => variantPath(src, w, ext))),
  );
}

async function buildManifest(sharp) {
  const manifest = {};
  for (const src of sources()) {
    const { width, height } = await sharp(src).metadata();
    manifest[src] = { width, height, widths: variantWidths(width) };
  }
  return manifest;
}

const formatManifest = (manifest) =>
  format(JSON.stringify(manifest), { parser: "json", printWidth: 100 });

if (import.meta.url === `file://${process.argv[1]}`) {
  const { default: sharp } = await import("sharp");
  const manifest = await buildManifest(sharp);
  const expected = expectedFiles(manifest);
  const existing = existsSync(OUT_DIR)
    ? readdirSync(OUT_DIR)
        .filter((f) => f !== "manifest.json")
        .map((f) => `${OUT_DIR}/${f}`)
    : [];

  if (process.argv.includes("--check")) {
    const missing = expected.filter((p) => !existsSync(p));
    const extra = existing.filter((p) => !expected.includes(p));
    const stale =
      !existsSync(MANIFEST) || readFileSync(MANIFEST, "utf8") !== (await formatManifest(manifest));
    if (missing.length || extra.length || stale) {
      if (missing.length) console.error(`Missing: ${missing.join(", ")}`);
      if (extra.length) console.error(`Unused: ${extra.join(", ")}`);
      if (stale) console.error(`${MANIFEST} is out of date.`);
      console.error("Run: npm run images");
      process.exit(1);
    }
    console.log(`${expected.length} optimised images are up to date.`);
  } else {
    mkdirSync(OUT_DIR, { recursive: true });
    const force = process.argv.includes("--force");
    let made = 0;
    for (const [src, entry] of Object.entries(manifest)) {
      for (const w of entry.widths) {
        for (const [ext, options] of Object.entries(FORMATS)) {
          const out = variantPath(src, w, ext);
          if (!force && existsSync(out)) continue;
          await sharp(src).resize({ width: w }).toFormat(ext, options).toFile(out);
          made++;
        }
      }
    }
    for (const p of existing.filter((p) => !expected.includes(p))) rmSync(p);
    writeFileSync(MANIFEST, await formatManifest(manifest));
    console.log(`Made ${made} optimised images (${expected.length} in total).`);
  }
}
