import { test, before } from "node:test";
import assert from "node:assert/strict";
import {
  buildReport,
  importCommissions,
  parseCsv,
  readCommissions,
  renderReport,
} from "../../scripts/revenue-report.js";
import { createDb } from "./db-helpers.js";

const period = { from: "2027-02-01", to: "2027-02-28" };

const csv = `external_id,sub_id,booked_at,amount,currency,status
GYG-1,angkor-wat_book-1-above,2027-02-03,12.50,USD,approved
GYG-2,angkor-wat_book-1-below,2027-02-04,8.00,USD,pending
GYG-3,angkor-wat_book-1-below,2027-02-05,9.00,USD,cancelled
GYG-4,bayon_tours-1,2027-02-06,5.00,USD,paid
GYG-5,old-page_book-1,2027-02-07,3.00,USD,approved
`;

let db;
before(async () => {
  db = await createDb();
  const click = (page, position, n, day = "2027-02-02") =>
    db.query(
      `insert into click (created_at, page, position, partner, offer_id, sub_id)
       select $1::timestamptz, $2, $3, 'getyourguide', 'x', $2 || '_' || $3 from generate_series(1, $4)`,
      [day, page, position, n],
    );
  await click("angkor-wat", "book-1-above", 50);
  await click("angkor-wat", "book-1-below", 40);
  await click("bayon", "tours-1", 10);
  await click("bayon", "tours-1", 99, "2027-03-02"); // outside the period
  const { rows, errors } = readCommissions(csv, { partner: "getyourguide" });
  assert.deepEqual(errors, []);
  await importCommissions(db, rows);
});

test("the CSV parser handles quotes, commas, newlines and a byte-order mark", () => {
  assert.deepEqual(parseCsv('\uFEFFa,b\r\n"x, y","say ""hi"""\n\n"multi\nline",2'), [
    ["a", "b"],
    ["x, y", 'say "hi"'],
    ["multi\nline", "2"],
  ]);
});

test("a commission report with problems lists every bad line and imports nothing", () => {
  const bad = `external_id,sub_id,booked_at,amount,currency,status
A,no-underscore,2027-02-01,1,USD,approved
B,p_q,01/02/2027,-1,EUR,maybe`;
  const { rows, errors } = readCommissions(bad, { partner: "viator" });
  assert.equal(rows.length, 0);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /Line 2: sub_id "no-underscore"/);
  assert.match(errors[1], /Line 3: .*booked_at.*amount.*status.*--rate/);
  assert.match(readCommissions("id,amount\n", { partner: "viator" }).errors[0], /Missing columns/);
});

test("amounts in other currencies are converted to USD with --rate", () => {
  const { rows } = readCommissions(
    "external_id,sub_id,booked_at,amount,currency,status\nK1,p_q,2027-02-01,10,EUR,approved",
    { partner: "klook", rate: 1.08 },
  );
  assert.equal(rows[0].amountUsd, 10.8);
});

test("EPC by page, partner, position and test variant, excluding cancelled bookings", async () => {
  const r = await buildReport(db, period);
  assert.deepEqual(r.total, {
    clicks: 100,
    bookings: 4,
    earnings: 28.5,
    epc: 0.285,
    conversion: 0.04,
  });
  const byPage = Object.fromEntries(r.page.map((p) => [p.key, p]));
  assert.equal(byPage["angkor-wat"].clicks, 90);
  assert.equal(byPage["angkor-wat"].bookings, 2);
  assert.equal(byPage["angkor-wat"].earnings, 20.5);
  assert.equal(byPage.bayon.clicks, 10);
  assert.equal(byPage.bayon.epc, 0.5);
  assert.equal(byPage["old-page"].clicks, 0);
  assert.equal(byPage["old-page"].epc, null);

  const variants = Object.fromEntries(r.variant.map((v) => [v.key, v]));
  assert.deepEqual(Object.keys(variants).sort(), ["above", "below"]);
  assert.equal(variants.above.epc, 0.25);
  assert.equal(variants.below.epc, 0.2);

  assert.deepEqual(r.orphans, [
    { partner: "getyourguide", sub_id: "old-page_book-1", bookings: 1, earnings: 3 },
  ]);
});

test("re-importing a report updates a booking's status instead of counting it twice", async () => {
  const { rows } = readCommissions(
    "external_id,sub_id,booked_at,amount,currency,status\nGYG-2,angkor-wat_book-1-below,2027-02-04,8.00,USD,cancelled",
    { partner: "getyourguide" },
  );
  await importCommissions(db, rows);
  const r = await buildReport(db, period);
  assert.equal(r.total.bookings, 3);
  assert.equal(r.total.earnings, 20.5);
  // Put it back for the other tests.
  const again = readCommissions(csv, { partner: "getyourguide" }).rows;
  await importCommissions(db, again);
});

test("the HTML report escapes values and is marked noindex", async () => {
  const r = await buildReport(db, period);
  r.page.push({ key: "<b>x</b>", clicks: 1, bookings: 0, earnings: 0, epc: 0, conversion: 0 });
  const html = renderReport(r, new Date("2027-03-01T09:00:00Z"));
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(html, /&lt;b&gt;x&lt;\/b&gt;/);
  assert.match(html, /EPC<b>\$0\.285<\/b>/);
  assert.match(html, /Bookings with no matching click/);
  assert.match(html, /Generated 2027-03-01 09:00 UTC/);
});
