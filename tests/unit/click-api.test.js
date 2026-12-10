import { test, before } from "node:test";
import assert from "node:assert/strict";
import { handleClick, validateClick, INSERT_CLICK, clickParams } from "../../api/click.js";
import { createDb } from "./db-helpers.js";

const goConfig = {
  clickEndpoint: "/api/click",
  partners: { getyourguide: { name: "GetYourGuide", hosts: ["www.getyourguide.com"] } },
  offers: { getyourguide: { "angkor-sunrise": "https://www.getyourguide.com/x" } },
};
const env = { DATABASE_URL: "postgres://test" };
const beacon = JSON.stringify({
  partner: "getyourguide",
  offer: "angkor-sunrise",
  page: "angkor-wat",
  position: "book-1-above",
  subId: "forged_value",
  at: "2027-02-15T08:00:00Z",
});

let db;
before(async () => {
  db = await createDb();
});
const insert = (click) => db.query(INSERT_CLICK, clickParams(click));

test("a beacon from /go is written to the click table with a rebuilt sub-ID", async () => {
  const result = await handleClick({ method: "POST", body: beacon, env, insert, goConfig });
  assert.deepEqual(result, { status: 204, body: null });
  const { rows } = await db.query("select page, position, partner, offer_id, sub_id from click");
  assert.deepEqual(rows, [
    {
      page: "angkor-wat",
      position: "book-1-above",
      partner: "getyourguide",
      offer_id: "angkor-sunrise",
      sub_id: "angkor-wat_book-1-above",
    },
  ]);
});

test("unknown partners and offers are rejected, so junk never reaches the table", () => {
  const unknownPartner = { ...JSON.parse(beacon), partner: "evil" };
  const unknownOffer = { ...JSON.parse(beacon), offer: "nope" };
  assert.equal(validateClick(unknownPartner, goConfig).error, "Unknown partner.");
  assert.equal(validateClick(unknownOffer, goConfig).error, "Unknown offer.");
  assert.equal(validateClick("{not json", goConfig).error, "Invalid JSON.");
  assert.equal(validateClick("x".repeat(3000), goConfig).error, "Too large.");
  assert.equal(
    validateClick({ ...unknownPartner, partner: "__proto__" }, goConfig).error,
    "Unknown partner.",
  );
});

test("page and position are cleaned like the /go service cleans them", () => {
  const { click } = validateClick(
    { partner: "getyourguide", offer: "angkor-sunrise", page: "<script>", position: "" },
    goConfig,
  );
  assert.equal(click.page, "script");
  assert.equal(click.position, "none");
  assert.equal(click.subId, "script_none");
});

test("the endpoint refuses other methods, other origins and a missing database", async () => {
  const call = (extra) =>
    handleClick({ method: "POST", body: beacon, env, insert, goConfig, ...extra });
  assert.equal((await call({ method: "GET" })).status, 405);
  assert.equal(
    (
      await call({
        origin: "https://evil.test",
        env: { ...env, ALLOWED_ORIGINS: "https://ok.test" },
      })
    ).status,
    403,
  );
  assert.equal((await call({ env: {} })).status, 503);
  assert.equal((await call({ body: "{}" })).status, 400);
});

test("a database failure is reported without throwing", async () => {
  const failing = async () => {
    throw new Error("connection refused");
  };
  const original = console.error;
  console.error = () => {};
  try {
    const result = await handleClick({
      method: "POST",
      body: beacon,
      env,
      insert: failing,
      goConfig,
    });
    assert.equal(result.status, 502);
  } finally {
    console.error = original;
  }
});
