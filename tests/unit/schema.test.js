import { test, before } from "node:test";
import assert from "node:assert/strict";
import { createDb } from "./db-helpers.js";

let db;
before(async () => {
  db = await createDb();
  await db.exec(`
    insert into destination (slug, name, kind, country_code) values ('cambodia', 'Cambodia', 'country', 'KH');
    insert into destination (slug, name, kind, country_code, parent_id)
      values ('siem-reap', 'Siem Reap', 'city', 'KH', (select id from destination where slug = 'cambodia'));
    insert into site (slug, name, destination_id, tradition, site_type, summary)
      values ('bayon', 'Bayon', (select id from destination where slug = 'siem-reap'),
              'buddhist', 'temple', 'Temple of faces.');
  `);
});

const siteId = async (slug = "bayon") =>
  (await db.query("select id from site where slug = $1", [slug])).rows[0].id;

const rejects = (sql, params, pattern) => assert.rejects(db.query(sql, params), pattern);

const addFact = (id, type, extra = {}) =>
  db.query(
    `insert into site_fact (site_id, fact_type, value, source_url, verified_at, verified_by)
     values ($1, $2, $3, $4, $5, 'tester')`,
    [
      id,
      type,
      JSON.stringify({ text: "x" }),
      extra.source ?? "https://example.org",
      extra.date ?? "2026-12-01",
    ],
  );

test("slugs must be lowercase with single hyphens", async () => {
  await rejects(
    "insert into destination (slug, name, kind, country_code) values ('Bad_Slug', 'X', 'country', 'XX')",
    [],
    /destination_slug_check/,
  );
});

test("a country has no parent and a city must have one", async () => {
  await rejects(
    "insert into destination (slug, name, kind, country_code) values ('orphan-city', 'X', 'city', 'KH')",
    [],
    /check/,
  );
});

test("facts need an https source and cannot be verified in the future", async () => {
  const id = await siteId();
  await assert.rejects(addFact(id, "photo_rule", { source: "http://example.org" }), /source_url/);
  await assert.rejects(addFact(id, "photo_rule", { date: "2999-01-01" }), /verified_at/);
});

test("only one fact per type, but several closures", async () => {
  const id = await siteId();
  await addFact(id, "permit");
  await assert.rejects(addFact(id, "permit"), /site_fact_one_per_type/);
  await addFact(id, "closure");
  await addFact(id, "closure");
});

test("media must be local, freely licensed and credited", async () => {
  const id = await siteId();
  const insert = (path, license) =>
    db.query(
      `insert into media (site_id, path, alt_text, author, license, source_url)
       values ($1, $2, 'Stone faces of the Bayon temple', 'Someone', $3, 'https://commons.wikimedia.org/x')`,
      [id, path, license],
    );
  await assert.rejects(insert("https://natgeo.example/x.jpg", "CC0"), /media_path_check/);
  await assert.rejects(insert("images/bayon.jpg", "All rights reserved"), /media_license_check/);
  await insert("images/bayon.jpg", "CC BY-SA 4.0");
});

test("a site cannot be published until its required facts exist", async () => {
  const id = await siteId();
  await rejects(
    "update site set status = 'published', published_at = now() where id = $1",
    [id],
    /missing facts: best_time, dress_code, getting_there, hours, ticket_price, time_needed/,
  );
  for (const type of [
    "hours",
    "ticket_price",
    "dress_code",
    "best_time",
    "time_needed",
    "getting_there",
  ]) {
    await addFact(id, type);
  }
  await db.query("update site set status = 'published', published_at = now() where id = $1", [id]);
  const { rows } = await db.query("select status from site where id = $1", [id]);
  assert.equal(rows[0].status, "published");
});

test("updated_at changes on update", async () => {
  const before = (await db.query("select updated_at from destination where slug = 'cambodia'"))
    .rows[0];
  await db.query("select pg_sleep(0.01)");
  await db.query("update destination set intro_md = 'Kingdom of wonder' where slug = 'cambodia'");
  const after = (await db.query("select updated_at from destination where slug = 'cambodia'"))
    .rows[0];
  assert.ok(after.updated_at > before.updated_at);
});
