import { test } from "node:test";
import assert from "node:assert/strict";
import { handleContact } from "../../api/contact.js";

const env = {
  BREVO_API_KEY: "test-key",
  CONTACT_TO_EMAIL: "owner@example.com",
  CONTACT_FROM_EMAIL: "hello@example.com",
};
const valid = {
  name: "Test Traveler",
  email: "traveler@example.com",
  message: "When should I visit Angkor?",
};

function fakeFetch(status = 201) {
  const calls = [];
  const impl = async (url, options) => {
    calls.push({ url, options, payload: JSON.parse(options.body) });
    return { ok: status >= 200 && status < 300, status };
  };
  return { calls, impl };
}

test("a valid message is sent through Brevo with a reply-to of the visitor", async () => {
  const brevo = fakeFetch();
  const result = await handleContact({ method: "POST", body: valid, env, fetchImpl: brevo.impl });
  assert.deepEqual(result, { status: 200, body: { ok: true } });
  assert.equal(brevo.calls.length, 1);
  const { url, options, payload } = brevo.calls[0];
  assert.equal(url, "https://api.brevo.com/v3/smtp/email");
  assert.equal(options.headers["api-key"], "test-key");
  assert.deepEqual(payload.to, [{ email: "owner@example.com" }]);
  assert.equal(payload.sender.email, "hello@example.com");
  assert.deepEqual(payload.replyTo, { email: "traveler@example.com", name: "Test Traveler" });
  assert.match(payload.textContent, /When should I visit Angkor\?/);
});

test("invalid input is rejected without sending", async () => {
  const brevo = fakeFetch();
  for (const body of [
    { ...valid, email: "nope" },
    { ...valid, name: "" },
    { ...valid, message: "short" },
    { ...valid, message: "x".repeat(5001) },
    null,
  ]) {
    const result = await handleContact({ method: "POST", body, env, fetchImpl: brevo.impl });
    assert.equal(result.status, 400, JSON.stringify(body));
  }
  assert.equal(brevo.calls.length, 0);
});

test("the spam trap pretends to succeed and sends nothing", async () => {
  const brevo = fakeFetch();
  const result = await handleContact({
    method: "POST",
    body: { ...valid, website: "spam" },
    env,
    fetchImpl: brevo.impl,
  });
  assert.equal(result.status, 200);
  assert.equal(brevo.calls.length, 0);
});

test("it reports not set up when the Brevo settings are missing", async () => {
  const result = await handleContact({
    method: "POST",
    body: valid,
    env: {},
    fetchImpl: fakeFetch().impl,
  });
  assert.equal(result.status, 503);
});

test("only POST is allowed, and only from allowed origins when they are set", async () => {
  assert.equal((await handleContact({ method: "GET", env })).status, 405);
  const restricted = { ...env, ALLOWED_ORIGINS: "https://example.org, https://www.example.org" };
  const brevo = fakeFetch();
  const blocked = await handleContact({
    method: "POST",
    origin: "https://evil.example",
    body: valid,
    env: restricted,
    fetchImpl: brevo.impl,
  });
  assert.equal(blocked.status, 403);
  const ok = await handleContact({
    method: "POST",
    origin: "https://www.example.org",
    body: valid,
    env: restricted,
    fetchImpl: brevo.impl,
  });
  assert.equal(ok.status, 200);
});

test("a Brevo failure becomes a 502 without leaking details", async () => {
  const result = await handleContact({
    method: "POST",
    body: valid,
    env,
    fetchImpl: fakeFetch(401).impl,
  });
  assert.deepEqual(result, {
    status: 502,
    body: { error: "Sorry, your message could not be sent." },
  });
});
