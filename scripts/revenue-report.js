// Revenue dashboard: imports partner commission reports and reports EPC (earnings per click) by
// page, partner and position, plus the booking-position A/B test. See docs/revenue-dashboard.md.
//
//   node scripts/revenue-report.js import <partner> <report.csv> [--rate <USD per unit>]
//   node scripts/revenue-report.js report [--from YYYY-MM-DD] [--to YYYY-MM-DD] [--out <file>]
//
// Both commands read DATABASE_URL from the environment. The report is written to reports/, which
// is git-ignored and never published: it holds business data.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PARTNER = /^[a-z0-9-]+$/;
const SUB_ID = /^[a-z0-9-]+_[a-z0-9-]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const STATUSES = new Set(["pending", "approved", "paid", "cancelled"]);
export const COLUMNS = ["external_id", "sub_id", "booked_at", "amount", "currency", "status"];

// A small CSV parser: quoted fields, doubled quotes, commas and newlines inside quotes.
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const input = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c === '"' && input[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && input[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

// Turns a commission report in the standard format (COLUMNS) into rows ready to insert.
// Returns every problem at once, so a report can be fixed in one pass.
export function readCommissions(text, { partner, rate = null }) {
  if (!PARTNER.test(partner ?? "")) return { errors: [`Bad partner key: "${partner}"`], rows: [] };
  const [header = [], ...lines] = parseCsv(text);
  const names = header.map((h) => h.trim().toLowerCase());
  const missing = COLUMNS.filter((c) => !names.includes(c));
  if (missing.length) return { errors: [`Missing columns: ${missing.join(", ")}`], rows: [] };

  const errors = [];
  const rows = [];
  lines.forEach((cells, i) => {
    const line = i + 2;
    const get = (name) => (cells[names.indexOf(name)] ?? "").trim();
    const row = {
      partner,
      externalId: get("external_id"),
      subId: get("sub_id").toLowerCase(),
      bookedAt: get("booked_at"),
      amount: Number(get("amount")),
      currency: get("currency").toUpperCase(),
      status: get("status").toLowerCase() || "pending",
    };
    const problems = [];
    if (!row.externalId) problems.push("no external_id");
    if (!SUB_ID.test(row.subId)) problems.push(`sub_id "${row.subId}" is not <page>_<position>`);
    if (!DATE.test(row.bookedAt)) problems.push(`booked_at "${row.bookedAt}" is not YYYY-MM-DD`);
    if (!Number.isFinite(row.amount) || row.amount < 0) problems.push("amount must be 0 or more");
    if (!/^[A-Z]{3}$/.test(row.currency)) problems.push(`currency "${row.currency}" is not a code`);
    if (!STATUSES.has(row.status))
      problems.push(`status "${row.status}" is not one of ${[...STATUSES].join(", ")}`);
    if (row.currency !== "USD" && rate === null && /^[A-Z]{3}$/.test(row.currency)) {
      problems.push(`amount is in ${row.currency}: pass --rate to convert it to USD`);
    }
    if (problems.length) {
      errors.push(`Line ${line}: ${problems.join("; ")}`);
      return;
    }
    row.amountUsd = Math.round(row.amount * (row.currency === "USD" ? 1 : rate) * 100) / 100;
    rows.push(row);
  });
  return { errors, rows };
}

// Inserts or updates commissions. A re-imported booking (same partner and external ID) takes the
// newer status and amount, so monthly reports can be imported again as bookings are approved.
export async function importCommissions(db, rows) {
  for (const r of rows) {
    await db.query(
      `insert into commission (partner, external_id, sub_id, booked_at, amount, currency, amount_usd, status)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       on conflict (partner, external_id) do update set
         sub_id = excluded.sub_id, booked_at = excluded.booked_at, amount = excluded.amount,
         currency = excluded.currency, amount_usd = excluded.amount_usd, status = excluded.status,
         imported_at = now()`,
      [r.partner, r.externalId, r.subId, r.bookedAt, r.amount, r.currency, r.amountUsd, r.status],
    );
  }
  return rows.length;
}

// Clicks and bookings for one grouping. Cancelled bookings don't count.
const GROUPS = {
  page: { click: "page", commission: "page" },
  partner: { click: "partner", commission: "partner" },
  position: { click: "position", commission: "position" },
  // The booking-position test tags positions as book-<n>-above or book-<n>-below.
  variant: {
    click: "substring(position from '-(above|below)$')",
    commission: "substring(position from '-(above|below)$')",
  },
};

export async function epcBy(db, group, { from, to }) {
  const g = GROUPS[group];
  const { rows } = await db.query(
    `with c as (
       select ${g.click} as key, count(*)::int as clicks
       from click where created_at >= $1::date and created_at < $2::date + 1
       group by 1
     ), k as (
       select ${g.commission} as key, count(*)::int as bookings, sum(amount_usd)::float as earnings
       from commission where status <> 'cancelled' and booked_at between $1::date and $2::date
       group by 1
     )
     select coalesce(c.key, k.key) as key, coalesce(c.clicks, 0) as clicks,
            coalesce(k.bookings, 0) as bookings, coalesce(k.earnings, 0) as earnings
     from c full join k on c.key = k.key
     where coalesce(c.key, k.key) is not null
     order by earnings desc, clicks desc, key`,
    [from, to],
  );
  return rows.map((r) => ({
    ...r,
    epc: r.clicks ? r.earnings / r.clicks : null,
    conversion: r.clicks ? r.bookings / r.clicks : null,
  }));
}

// Bookings whose sub-ID matches no click: a sign of a broken link or a report from another site.
export async function unmatched(db, { from, to }) {
  const { rows } = await db.query(
    `select k.partner, k.sub_id, count(*)::int as bookings, sum(k.amount_usd)::float as earnings
     from commission k
     where k.status <> 'cancelled' and k.booked_at between $1::date and $2::date
       and not exists (select 1 from click c where c.partner = k.partner and c.sub_id = k.sub_id)
     group by 1, 2 order by earnings desc`,
    [from, to],
  );
  return rows;
}

export async function buildReport(db, period) {
  const [page, partner, position, variant, orphans] = await Promise.all([
    epcBy(db, "page", period),
    epcBy(db, "partner", period),
    epcBy(db, "position", period),
    epcBy(db, "variant", period),
    unmatched(db, period),
  ]);
  const total = partner.reduce(
    (t, r) => ({
      clicks: t.clicks + r.clicks,
      bookings: t.bookings + r.bookings,
      earnings: t.earnings + r.earnings,
    }),
    { clicks: 0, bookings: 0, earnings: 0 },
  );
  total.epc = total.clicks ? total.earnings / total.clicks : null;
  total.conversion = total.clicks ? total.bookings / total.clicks : null;
  return { period, total, page, partner, position, variant, orphans };
}

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const usd = (n) => (n === null ? "–" : `$${n.toFixed(2)}`);
const epc = (n) => (n === null ? "–" : `$${n.toFixed(3)}`);
const pct = (n) => (n === null ? "–" : `${(n * 100).toFixed(1)}%`);

function table(title, label, rows, note = "") {
  const body = rows.length
    ? rows
        .map(
          (r) =>
            `<tr><th scope="row">${esc(r.key)}</th><td>${r.clicks}</td><td>${r.bookings}</td><td>${pct(r.conversion)}</td><td>${usd(r.earnings)}</td><td>${epc(r.epc)}</td></tr>`,
        )
        .join("\n")
    : `<tr><td colspan="6">No clicks or bookings in this period.</td></tr>`;
  return `<section>
<h2>${esc(title)}</h2>${note ? `\n<p>${note}</p>` : ""}
<table>
<thead><tr><th scope="col">${esc(label)}</th><th scope="col">Clicks</th><th scope="col">Bookings</th><th scope="col">Conversion</th><th scope="col">Earnings</th><th scope="col">EPC</th></tr></thead>
<tbody>
${body}
</tbody>
</table>
</section>`;
}

export function renderReport(r, generatedAt = new Date()) {
  const orphans = r.orphans.length
    ? `<section>
<h2>Bookings with no matching click</h2>
<p>Check these sub-IDs: a broken link, a click logged before tracking was switched on, or a booking from another site.</p>
<table>
<thead><tr><th scope="col">Partner</th><th scope="col">Sub-ID</th><th scope="col">Bookings</th><th scope="col">Earnings</th></tr></thead>
<tbody>
${r.orphans.map((o) => `<tr><td>${esc(o.partner)}</td><td>${esc(o.sub_id)}</td><td>${o.bookings}</td><td>${usd(o.earnings)}</td></tr>`).join("\n")}
</tbody>
</table>
</section>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Threshold revenue: ${esc(r.period.from)} to ${esc(r.period.to)}</title>
<style>
body { font: 16px/1.5 system-ui, sans-serif; color: #1c2833; margin: 2rem auto; max-width: 960px; padding: 0 1rem; }
h1 { margin-bottom: 0.25rem; }
.meta { color: #566573; margin-top: 0; }
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1.5rem 0; }
.kpi { border: 1px solid #d5dbdb; border-radius: 8px; padding: 0.75rem 1rem; }
.kpi b { display: block; font-size: 1.5rem; }
table { border-collapse: collapse; width: 100%; margin-bottom: 2rem; font-variant-numeric: tabular-nums; }
th, td { border-bottom: 1px solid #e5e8e8; padding: 0.4rem 0.6rem; text-align: right; }
th:first-child, td:first-child { text-align: left; }
thead th { background: #f4f6f6; }
</style>
</head>
<body>
<h1>Revenue and EPC</h1>
<p class="meta">${esc(r.period.from)} to ${esc(r.period.to)}. Earnings in USD, excluding cancelled bookings. Generated ${esc(generatedAt.toISOString().slice(0, 16).replace("T", " "))} UTC.</p>
<div class="kpis">
<div class="kpi">Clicks<b>${r.total.clicks}</b></div>
<div class="kpi">Bookings<b>${r.total.bookings}</b></div>
<div class="kpi">Conversion<b>${pct(r.total.conversion)}</b></div>
<div class="kpi">Earnings<b>${usd(r.total.earnings)}</b></div>
<div class="kpi">EPC<b>${epc(r.total.epc)}</b></div>
</div>
${table("By page", "Page", r.page)}
${table("By partner", "Partner", r.partner)}
${table("By position", "Position", r.position, "Where on the page the link was: <code>book-1</code> is the first link in the booking module, <code>tours-1</code> the first in the tours section.")}
${table("Booking position test", "Variant", r.variant, "Booking module above vs below the opening hours. Read docs/experiments.md before calling a winner: the test needs about 9,000 views per variant.")}
${orphans}
</body>
</html>
`;
}

function arg(args, name, fallback = null) {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1];
}

async function connect() {
  if (!process.env.DATABASE_URL) {
    console.error("Set DATABASE_URL first (see docs/setup/neon.md).");
    process.exit(1);
  }
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(process.env.DATABASE_URL);
  return { query: async (text, params) => ({ rows: await sql.query(text, params) }) };
}

async function main(args) {
  const [command] = args;
  if (command === "import") {
    const [, partner, file] = args;
    const rate = arg(args, "--rate");
    const { rows, errors } = readCommissions(readFileSync(file, "utf8"), {
      partner,
      rate: rate === null ? null : Number(rate),
    });
    if (errors.length) {
      console.error(`Nothing imported. Fix these lines in ${file}:\n${errors.join("\n")}`);
      process.exit(1);
    }
    const n = await importCommissions(await connect(), rows);
    console.log(`Imported ${n} ${partner} bookings.`);
  } else if (command === "report") {
    const today = new Date().toISOString().slice(0, 10);
    const monthAgo = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const period = { from: arg(args, "--from", monthAgo), to: arg(args, "--to", today) };
    if (!DATE.test(period.from) || !DATE.test(period.to)) {
      console.error("Dates must be YYYY-MM-DD.");
      process.exit(1);
    }
    const out = arg(args, "--out", `reports/revenue-${period.from}-to-${period.to}.html`);
    const report = await buildReport(await connect(), period);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, renderReport(report));
    console.log(
      `${report.total.clicks} clicks, ${report.total.bookings} bookings, ${usd(report.total.earnings)}. Wrote ${out}`,
    );
  } else {
    console.error(
      "Usage:\n  node scripts/revenue-report.js import <partner> <report.csv> [--rate <USD per unit>]\n  node scripts/revenue-report.js report [--from YYYY-MM-DD] [--to YYYY-MM-DD] [--out <file>]",
    );
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await main(process.argv.slice(2));
