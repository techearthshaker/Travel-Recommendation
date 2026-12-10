import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  expectedFiles,
  loadManifest,
  srcset,
  variantPath,
  variantWidths,
} from "../../scripts/build-images.js";
import { picture } from "../../scripts/build-site.js";

test("variant widths never upscale, and keep a large original width", () => {
  assert.deepEqual(variantWidths(1280), [480, 960, 1280]);
  assert.deepEqual(variantWidths(1200), [480, 960, 1200]);
  assert.deepEqual(variantWidths(1000), [480, 960]);
  assert.deepEqual(variantWidths(300), [300]);
});

test("srcset lists every width for a format", () => {
  const entry = { width: 1000, height: 500, widths: [480, 960] };
  assert.equal(variantPath("images/a.jpg", 480, "avif"), "images/opt/a-480.avif");
  assert.equal(
    srcset("images/a.jpg", entry, "webp", "../../"),
    "../../images/opt/a-480.webp 480w, ../../images/opt/a-960.webp 960w",
  );
});

test("picture() wraps the JPEG with AVIF and WebP sources", () => {
  const image = { src: "images/a.jpg", alt: "A <b>", width: 1000, height: 500 };
  const images = { "images/a.jpg": { width: 1000, height: 500, widths: [480, 960] } };
  const html = picture(image, "../", images, { eager: true });
  assert.match(
    html,
    /^<picture><source type="image\/avif" srcset="..\/images\/opt\/a-480.avif 480w/,
  );
  assert.match(html, /<source type="image\/webp"/);
  assert.match(
    html,
    /<img src="..\/images\/a.jpg" alt="A &lt;b&gt;" width="1000" height="500" fetchpriority="high"/,
  );
  assert.doesNotMatch(picture(image, "", {}), /<picture>/, "no copies: plain img");
  assert.match(picture(image, "", {}), /loading="lazy"/);
});

test("every photo has its optimised copies", () => {
  const manifest = loadManifest();
  assert.ok(Object.keys(manifest).length > 0);
  for (const file of expectedFiles(manifest)) assert.ok(existsSync(file), file);
});
