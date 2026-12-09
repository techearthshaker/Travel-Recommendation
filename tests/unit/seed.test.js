import { test } from "node:test";
import assert from "node:assert/strict";
import { createDb } from "./db-helpers.js";
import { buildSeedSql } from "../../scripts/import-legacy-json.js";

test("the legacy seed loads into the schema as drafts with credited media", async () => {
  const db = await createDb({ seed: true });
  const { rows } = await db.query(`
    select s.slug, s.status, d.slug as city, p.country_code, count(m.id)::int as media
      from site s
      join destination d on d.id = s.destination_id
      join destination p on p.id = d.parent_id
      left join media m on m.site_id = s.id
     group by s.slug, s.status, d.slug, p.country_code
     order by s.slug`);
  assert.deepEqual(rows, [
    { slug: "angkor-wat", status: "draft", city: "siem-reap", country_code: "KH", media: 1 },
    { slug: "taj-mahal", status: "draft", city: "agra", country_code: "IN", media: 1 },
  ]);
});

test("every seeded site still lists its missing facts", async () => {
  const db = await createDb({ seed: true });
  const { rows } = await db.query(
    "select count(distinct site_id)::int as n from site_missing_facts",
  );
  assert.equal(rows[0].n, 2);
});

test("an unknown legacy temple fails loudly instead of guessing", () => {
  assert.throws(
    () =>
      buildSeedSql({ temples: [{ name: "Borobudur, Indonesia", description: "x", image: {} }] }),
    /No mapping for legacy temple "Borobudur, Indonesia"/,
  );
});

test("quotes in legacy text are escaped", () => {
  const sql = buildSeedSql({
    temples: [
      {
        name: "Taj Mahal, India",
        description: "Shah Jahan's tribute",
        image: {
          src: "images/taj-mahal.jpg",
          alt: "x".repeat(10),
          credit: "a",
          license: "CC0",
          sourceUrl: "https://x",
        },
      },
    ],
  });
  assert.match(sql, /'Shah Jahan''s tribute'/);
});
