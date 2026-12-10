// Click logging endpoint, deployed by Vercel as a serverless function at /api/click.
// The /go link service sends one beacon per partner click; this writes one row to the click table,
// which the revenue report (scripts/revenue-report.js) matches to partner commissions by sub-ID.
//
// No personal data is stored: no IP address, no user agent, no cookie or session ID.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   DATABASE_URL     Postgres connection string (secret; never commit it). See docs/setup/neon.md.
//   ALLOWED_ORIGINS  optional, comma-separated, e.g. https://example.com,https://www.example.com
// To switch logging on, set "clickEndpoint": "/api/click" in go/config.json.

import config from "../go/config.json" with { type: "json" };
import { clean, subId } from "../go/go.js";

const MAX_BODY = 2000;

// Checks a beacon against the link service config, so only real partner offers are logged.
export function validateClick(body, goConfig = config) {
  let data = body;
  if (typeof data === "string") {
    if (data.length > MAX_BODY) return { error: "Too large." };
    try {
      data = JSON.parse(data);
    } catch {
      return { error: "Invalid JSON." };
    }
  }
  if (!data || typeof data !== "object") return { error: "Invalid request." };

  const partner = String(data.partner ?? "");
  const offer = String(data.offer ?? "");
  if (!Object.hasOwn(goConfig.partners, partner)) return { error: "Unknown partner." };
  if (!Object.hasOwn(goConfig.offers[partner] ?? {}, offer)) return { error: "Unknown offer." };

  // The sub-ID is rebuilt here rather than trusted from the request.
  return {
    click: {
      partner,
      offer,
      page: clean(data.page) || "unknown",
      position: clean(data.position, 20) || "none",
      subId: subId(data.page, data.position),
    },
  };
}

// Pure request handling, so it can be tested without Vercel or a database.
export async function handleClick({ method, origin, body, env, insert, goConfig = config }) {
  if (method !== "POST") return { status: 405, body: { error: "Method not allowed." } };

  const allowed = (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  if (allowed.length && origin && !allowed.includes(origin)) {
    return { status: 403, body: { error: "Forbidden." } };
  }
  if (!env.DATABASE_URL) return { status: 503, body: { error: "Click logging is not set up." } };

  const { click, error } = validateClick(body, goConfig);
  if (error) return { status: 400, body: { error } };

  try {
    await insert(click);
  } catch (err) {
    console.error("Click insert failed", err.message);
    return { status: 502, body: { error: "Could not record the click." } };
  }
  return { status: 204, body: null };
}

export const INSERT_CLICK =
  "insert into click (page, position, partner, offer_id, sub_id) values ($1, $2, $3, $4, $5)";

export const clickParams = (click) => [
  click.page,
  click.position,
  click.partner,
  click.offer,
  click.subId,
];

// Vercel Node.js function entry point.
export default async function handler(req, res) {
  const { neon } = await import("@neondatabase/serverless");
  const result = await handleClick({
    method: req.method,
    origin: req.headers.origin,
    body: req.body,
    env: process.env,
    insert: (click) => neon(process.env.DATABASE_URL).query(INSERT_CLICK, clickParams(click)),
  });
  res.setHeader("Cache-Control", "no-store");
  if (result.status === 204) return res.status(204).end();
  return res.status(result.status).json(result.body);
}
