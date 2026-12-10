// Builds the static guide pages from content/:
//   content/sites/<slug>.json         -> sites/<slug>/index.html         (site guide, PRD A1)
//   content/destinations/<slug>.json  -> destinations/<slug>/index.html  (destination hub, PRD A2)
//   + search-index.json for the home page search (PRD B1)
//   + sitemap.xml and robots.txt (published pages only)
//
// Usage: node scripts/build-site.js          write the files
//        node scripts/build-site.js --check  fail if the committed files are out of date
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { format } from "prettier";
import { searchTokens } from "../search.js";
import { loadManifest, srcset } from "./build-images.js";

export const REQUIRED_FACTS = [
  "hours",
  "ticket_price",
  "dress_code",
  "best_time",
  "time_needed",
  "getting_there",
];

export const FACT_LABELS = {
  hours: "Opening hours",
  ticket_price: "Tickets",
  dress_code: "Dress code",
  best_time: "Best time to visit",
  time_needed: "How long to spend",
  getting_there: "Getting there",
  photo_rule: "Photography",
  closure: "Closures",
  accessibility: "Accessibility",
  permit: "Permits",
};

const TRADITION_LABELS = {
  buddhist: "Buddhist",
  hindu: "Hindu",
  islamic: "Islamic",
  "multi-faith": "Hindu and Buddhist",
  shinto: "Shinto",
};

const readJsonDir = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".json"))
        .sort()
        .map((f) => JSON.parse(readFileSync(`${dir}/${f}`, "utf8")))
    : [];

export const escapeHtml = (text) =>
  String(text ?? "").replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch],
  );

// Paragraph text may use **bold** and [label](https://link). Everything else is escaped.
export function inline(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|\.\.\/[^)\s]+)\)/g, (_, label, href) =>
      href.startsWith("https://")
        ? `<a href="${href}" target="_blank" rel="noopener">${label}</a>`
        : `<a href="${href}">${label}</a>`,
    );
}

const paragraphs = (list = []) => list.map((p) => `<p>${inline(p)}</p>`).join("\n");

export const isVerified = (fact) =>
  Boolean(fact && fact.source?.startsWith("https://") && fact.verifiedAt && fact.verifiedBy);

// A site or destination may be published only when every required fact is verified.
export function publishProblems(item, required = REQUIRED_FACTS) {
  return required
    .filter((type) => !isVerified(item.facts?.[type]))
    .map((type) => `${type} is not verified`);
}

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function factBlock(type, fact) {
  if (!fact) return "";
  const status = isVerified(fact)
    ? `<p class="fact-meta">Last verified ${formatDate(fact.verifiedAt)} · <a href="${escapeHtml(fact.source)}" target="_blank" rel="noopener">Source</a></p>`
    : `<p class="fact-meta fact-unverified">Not yet verified. Check locally before you go${
        fact.source
          ? ` · <a href="${escapeHtml(fact.source)}" target="_blank" rel="noopener">Official source to check</a>`
          : ""
      }</p>`;
  const lines = Array.isArray(fact.text) ? fact.text : [fact.text];
  return `<section class="fact" id="${type.replace("_", "-")}">
  <h2>${FACT_LABELS[type]}</h2>
  ${paragraphs(lines)}
  ${status}
</section>`;
}

// Sizes hints for the browser: how wide each kind of image is drawn.
export const SIZES = {
  guide: "(max-width: 52rem) 100vw, 52rem",
  card: "(max-width: 30rem) 100vw, 20rem",
};

// A <picture> with AVIF and WebP copies (scripts/build-images.js) and the original JPEG as the
// fallback. Photos without copies get a plain <img>.
export function picture(image, prefix, images = {}, { sizes = SIZES.card, eager = false } = {}) {
  const entry = images[image.src];
  const img = `<img src="${prefix}${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" />`;
  if (!entry) return img;
  const sources = ["avif", "webp"]
    .map(
      (ext) =>
        `<source type="image/${ext}" srcset="${escapeHtml(srcset(image.src, entry, ext, prefix))}" sizes="${sizes}" />`,
    )
    .join("");
  return `<picture>${sources}${img}</picture>`;
}

function photo(image, prefix, { eager = false, images = {} } = {}) {
  if (!image) return "";
  const license = image.licenseUrl
    ? `<a href="${escapeHtml(image.licenseUrl)}" target="_blank" rel="noopener">${escapeHtml(image.license)}</a>`
    : escapeHtml(image.license);
  return `<figure class="guide-photo">
  ${picture(image, prefix, images, { sizes: SIZES.guide, eager })}
  <figcaption class="photo-credit">Photo: <a href="${escapeHtml(image.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(image.credit)}</a>, ${license}</figcaption>
</figure>`;
}

function layout({
  title,
  description,
  canonical,
  prefix,
  draft,
  jsonLd,
  body,
  signup = "",
  head = "",
  scripts = "",
}) {
  const ld = jsonLd
    .map((data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`)
    .join("\n");
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    ${draft ? '<meta name="robots" content="noindex, nofollow" />' : ""}
    <link rel="canonical" href="${canonical}" />
    <link rel="stylesheet" href="${prefix}travel_recommendation.css" />
    ${head}
    <link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml" />
    ${ld}
  </head>
  <body class="guide-page">
    <nav class="navbar" aria-label="Main">
      <div class="logo">
        <img src="${prefix}logo.png" alt="" />
        <span>Threshold</span>
      </div>
      <ul class="nav-links">
        <li><a href="${prefix}index.html">Home</a></li>
        <li><a href="${prefix}about_us.html">About Us</a></li>
        <li><a href="${prefix}contact_us.html">Contact Us</a></li>
      </ul>
    </nav>
    ${
      draft
        ? `<p class="draft-banner" role="note"><strong>Draft.</strong> This page has not been fact-checked yet. Confirm hours, prices and rules with the official sources before you travel.</p>`
        : ""
    }
    <main class="guide">
${body}
    </main>
    ${signup}
    ${scripts}
    <footer class="site-footer">
      <a href="${prefix}privacy.html">Privacy</a>
      <a href="${prefix}terms.html">Terms</a>
      <a href="${prefix}disclosure.html">Affiliate disclosure</a>
    </footer>
  </body>
</html>
`;
}

const breadcrumbsLd = (siteUrl, crumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${siteUrl}/${c.path}`,
  })),
});

const faqLd = (faq) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\*\*|\[|\]\([^)]*\)/g, "") },
  })),
});

function breadcrumbNav(crumbs, prefix) {
  const items = crumbs.map((c, i) =>
    i === crumbs.length - 1
      ? `<li aria-current="page">${escapeHtml(c.name)}</li>`
      : `<li><a href="${prefix}${c.path || "index.html"}">${escapeHtml(c.name)}</a></li>`,
  );
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items.join("")}</ol></nav>`;
}

// Email signup box (PRD D1). Hidden until content/site.json has an email endpoint; signup.js
// reveals it.
export function signupBox(email, prefix, source) {
  return `<aside class="signup" aria-labelledby="signup-title" hidden>
  <h2 id="signup-title">${escapeHtml(email.title)}</h2>
  <p>${escapeHtml(email.pitch)}</p>
  <form data-endpoint="${escapeHtml(email.endpoint ?? "")}" data-email-field="${escapeHtml(email.emailField ?? "email")}" data-source="${escapeHtml(source)}" novalidate>
    <label for="signup-email">Email address</label>
    <div class="signup-row">
      <input type="email" id="signup-email" name="email" autocomplete="email" required />
      <button type="submit">Sign up</button>
    </div>
    <div class="hp-field" aria-hidden="true">
      <label for="signup-website">Leave this field empty</label>
      <input type="text" id="signup-website" name="website" tabindex="-1" autocomplete="off" />
    </div>
    <p class="fact-meta">We'll email you to confirm first. Unsubscribe any time. See our <a href="${prefix}privacy.html">privacy policy</a>.</p>
  </form>
  <p class="signup-status" role="status" aria-live="polite"></p>
</aside>
<script src="${prefix}signup.js"></script>`;
}

// "Book this visit" (PRD section 6): the top three tours for a site, all through /go.
// Booking position A/B test (docs/experiments.md). This runs in <head>, before the page is drawn,
// so the module never moves: each page view is assigned at random, and nothing is stored.
export const BOOKING_AB_SCRIPT =
  'document.documentElement.dataset.bookingPosition = Math.random() < 0.5 ? "above" : "below";';

// With a slot ("above" or "below"), the module is one arm of the A/B test: its IDs are unique,
// CSS shows only the assigned slot, and the variant is added to each link's position code, which
// flows into the partner's sub-ID so bookings can be counted per variant.
export function bookModule(site, offers, { slot } = {}) {
  const tours = (site.tours ?? []).filter((t) => offers[t.partner]?.[t.offer]).slice(0, 3);
  if (tours.length === 0) return "";
  const items = tours
    .map((t, i) => {
      const price =
        t.priceFrom && t.currency
          ? `<span class="book-price">From ${escapeHtml(t.currency)} ${escapeHtml(t.priceFrom)}</span>`
          : "";
      const meta = [t.duration, t.partnerName].filter(Boolean).map(escapeHtml).join(" · ");
      return `<li class="book-item">
  <a href="../../go/?partner=${escapeHtml(t.partner)}&amp;offer=${escapeHtml(t.offer)}&amp;p=${site.slug}&amp;pos=book-${i + 1}${slot ? `-${slot}` : ""}" rel="sponsored noopener">${escapeHtml(t.label)}</a>
  ${meta ? `<span class="fact-meta">${meta}</span>` : ""}${price}
</li>`;
    })
    .join("");
  const id = slot ? `book-${slot}` : "book";
  return `<section id="${id}" class="book-module"${slot ? ` data-ab-slot="${slot}"` : ""} aria-labelledby="${id}-title">
  <h2 id="${id}-title">Book this visit</h2>
  <ul>${items}</ul>
  <p class="fact-meta">Affiliate links: we may earn a commission at no extra cost to you. <a href="../../disclosure.html">How we make money</a>.</p>
</section>`;
}

const CHECKLIST_FOR = {
  buddhist: "buddhist-etiquette",
  "multi-faith": "buddhist-etiquette",
  shinto: "japan-shrine-temple-etiquette",
};
// A site can name its own checklist, e.g. Japanese Buddhist temples use the Japan checklist.
export const checklistFor = (site) => site.checklist ?? CHECKLIST_FOR[site.tradition];

function toursSection(site, offers) {
  const links = (site.tours ?? []).filter((t) => offers[t.partner]?.[t.offer]);
  const body = links.length
    ? `<ul class="tour-list">${links
        .map(
          (t, i) =>
            `<li><a href="../../go/?partner=${t.partner}&amp;offer=${t.offer}&amp;p=${site.slug}&amp;pos=tours-${i + 1}" rel="sponsored noopener">${escapeHtml(t.label)}</a></li>`,
        )
        .join("")}</ul>
       <p class="fact-meta">We may earn a commission if you book through these links. <a href="../../disclosure.html">How we make money</a>.</p>`
    : `<p>We're still choosing which tours and guides to recommend here. Until then, you can hire a licensed local guide: ask to see their guide licence before you agree a price.</p>`;
  return `<section id="tours"><h2>Tours and guides</h2>${body}</section>`;
}

// Search engines cut titles at about 60–70 characters, so long names get a shorter title.
export function guideTitle(name) {
  const full = `${name}: hours, tickets, dress code and tips | Threshold`;
  return full.length <= 70 ? full : `${name}: visitor guide | Threshold`;
}

export function renderSite(site, ctx) {
  const prefix = "../../";
  const destination = ctx.destinations.find((d) => d.slug === site.destination);
  if (!destination) throw new Error(`${site.slug}: unknown destination "${site.destination}"`);
  const crumbs = [
    { name: "Home", path: "" },
    { name: destination.name, path: `destinations/${destination.slug}/` },
    { name: site.name, path: `sites/${site.slug}/` },
  ];
  const draft = site.status !== "published";
  const canonical = `${ctx.siteUrl}/sites/${site.slug}/`;
  const facts = site.facts ?? {};
  const checklist = ctx.checklists.find((c) => c.slug === checklistFor(site));
  const nearby = (site.nearby ?? [])
    .map((slug) => ctx.sites.find((s) => s.slug === slug))
    .filter(Boolean);

  // A/B test v1: only on guides that show the booking module at all.
  const bookingTest =
    ctx.experiments?.bookingPosition?.enabled && bookModule(site, ctx.offers) !== "";

  const factOrder = [
    "hours",
    "closure",
    "ticket_price",
    "dress_code",
    "photo_rule",
    "best_time",
    "time_needed",
    "getting_there",
    "accessibility",
  ];

  const attraction = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: site.name,
    alternateName: site.altNames,
    description: site.summary,
    url: canonical,
    image: site.image ? `${ctx.siteUrl}/${site.image.src}` : undefined,
    geo: site.geo
      ? { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng }
      : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: destination.name,
      addressCountry: destination.countryCode,
    },
    touristType: "Cultural and religious heritage",
  };

  const body = `
${breadcrumbNav(crumbs, prefix)}
<header class="guide-header">
  <p class="guide-kicker">${escapeHtml([TRADITION_LABELS[site.tradition], site.siteTypeLabel, site.unesco ? "UNESCO World Heritage" : null].filter(Boolean).join(" · "))}</p>
  <h1>${escapeHtml(site.name)}</h1>
  <p class="guide-summary">${inline(site.summary)}</p>
</header>
${photo(site.image, prefix, { eager: true, images: ctx.images })}
<nav class="toc" aria-label="On this page">
  <ul>
    <li><a href="#overview">Overview</a></li>
    ${factOrder
      .filter((t) => facts[t])
      .map((t) => `<li><a href="#${t.replace("_", "-")}">${FACT_LABELS[t]}</a></li>`)
      .join("")}
    <li><a href="#etiquette">Etiquette</a></li>
    <li><a href="#what-to-see">What to see</a></li>
    <li><a href="#nearby">Nearby</a></li>
    <li><a href="#tours">Tours</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ul>
</nav>
<section id="overview"><h2>Overview</h2>${paragraphs(site.overview)}</section>
${bookingTest ? bookModule(site, ctx.offers, { slot: "above" }) : ""}
<div class="fact-grid">
${factOrder.map((t) => factBlock(t, facts[t])).join("\n")}
</div>
${bookingTest ? bookModule(site, ctx.offers, { slot: "below" }) : bookModule(site, ctx.offers)}
<section id="etiquette"><h2>Etiquette</h2><ul>${(site.etiquette ?? []).map((e) => `<li>${inline(e)}</li>`).join("")}</ul>${
    checklist
      ? `<p class="checklist-link"><a href="../../checklists/${checklist.slug}/">${escapeHtml(checklist.linkText)}</a></p>`
      : ""
  }</section>
<section id="what-to-see"><h2>What to see</h2>${(site.whatToSee ?? [])
    .map((w) => `<h3>${escapeHtml(w.title)}</h3>${paragraphs([w.text])}`)
    .join("\n")}</section>
<section id="nearby"><h2>Nearby sites</h2><ul>${nearby
    .map(
      (n) => `<li><a href="../${n.slug}/">${escapeHtml(n.name)}</a>: ${escapeHtml(n.summary)}</li>`,
    )
    .join(
      "",
    )}<li><a href="../../destinations/${destination.slug}/">All sites around ${escapeHtml(destination.name)}</a></li></ul></section>
${toursSection(site, ctx.offers)}
<section id="faq"><h2>Frequently asked questions</h2>${(site.faq ?? [])
    .map((f) => `<h3>${escapeHtml(f.q)}</h3>${paragraphs([f.a])}`)
    .join("\n")}</section>
<section id="sources" class="sources"><h2>Sources</h2><ul>${(site.sources ?? [])
    .map(
      (s) =>
        `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.name)}</a></li>`,
    )
    .join("")}</ul></section>`;

  return layout({
    title: guideTitle(site.name),
    description: site.summary,
    canonical,
    prefix,
    draft,
    jsonLd: [attraction, breadcrumbsLd(ctx.siteUrl, crumbs), faqLd(site.faq ?? [])],
    body,
    signup: signupBox(ctx.email, prefix, `site:${site.slug}`),
    head: bookingTest ? `<script>${BOOKING_AB_SCRIPT}</script>` : "",
    scripts: bookingTest ? `<script src="${prefix}ab.js"></script>` : "",
  });
}

// A schematic map: plots each site's coordinates in an SVG, with no third-party map tiles.
export function siteMap(sites) {
  const located = sites.filter((s) => s.geo);
  if (located.length === 0) return "";
  const lats = located.map((s) => s.geo.lat);
  const lngs = located.map((s) => s.geo.lng);
  const [minLat, maxLat, minLng, maxLng] = [
    Math.min(...lats),
    Math.max(...lats),
    Math.min(...lngs),
    Math.max(...lngs),
  ];
  const w = 600;
  const h = 360;
  const pad = 60;
  // Each direction is stretched to fill the map, so it reads clearly even when one site is far
  // from the rest. That keeps the order and direction of sites but not true distances.
  const x = (lng) => pad + ((lng - minLng) / (maxLng - minLng || 1)) * (w - 2 * pad);
  const y = (lat) => h - pad - ((lat - minLat) / (maxLat - minLat || 1)) * (h - 2 * pad);
  const pins = located
    .map((s) => {
      const cx = x(s.geo.lng);
      const cy = y(s.geo.lat);
      // Labels near an edge are aligned inwards so they are not cut off.
      const [anchor, lx] =
        cx < w / 4 ? ["start", cx - 10] : cx > (w * 3) / 4 ? ["end", cx + 10] : ["middle", cx];
      return `<a href="../../sites/${s.slug}/"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" /><text x="${lx.toFixed(1)}" y="${(cy - 12).toFixed(1)}" text-anchor="${anchor}">${escapeHtml(s.name)}</text></a>`;
    })
    .join("");
  return `<figure class="site-map">
  <svg viewBox="0 0 ${w} ${h}" role="group" aria-label="Map showing where each site is, relative to the others. Each name links to its guide.">${pins}</svg>
  <figcaption>Schematic map: shows which direction each site is from the others, not true distances. North is up.</figcaption>
</figure>`;
}

export function renderDestination(destination, ctx) {
  const prefix = "../../";
  const sites = ctx.sites.filter((s) => s.destination === destination.slug);
  const crumbs = [
    { name: "Home", path: "" },
    { name: destination.name, path: `destinations/${destination.slug}/` },
  ];
  const draft = destination.status !== "published";
  const canonical = `${ctx.siteUrl}/destinations/${destination.slug}/`;
  const traditions = [...new Set(sites.map((s) => s.tradition).filter(Boolean))].sort();

  const cards = sites
    .map(
      (s) => `<li class="site-card" data-tradition="${escapeHtml(s.tradition ?? "")}">
  <a href="../../sites/${s.slug}/">
    ${s.image ? picture(s.image, prefix, ctx.images) : ""}
    <h3>${escapeHtml(s.name)}</h3>
  </a>
  <p>${escapeHtml(s.summary)}</p>
  <p class="fact-meta">${escapeHtml([TRADITION_LABELS[s.tradition], s.facts?.time_needed?.short].filter(Boolean).join(" · "))}</p>
</li>`,
    )
    .join("\n");

  const facts = destination.facts ?? {};
  const body = `
${breadcrumbNav(crumbs, prefix)}
<header class="guide-header">
  <p class="guide-kicker">${escapeHtml(destination.kicker ?? "")}</p>
  <h1>${escapeHtml(destination.title ?? destination.name)}</h1>
  <p class="guide-summary">${inline(destination.summary)}</p>
</header>
${photo(destination.image, prefix, { eager: true, images: ctx.images })}
<section id="overview"><h2>Overview</h2>${paragraphs(destination.overview)}</section>
<section id="sites">
  <h2>Sites to visit</h2>
  <div class="site-filters" role="group" aria-label="Filter sites by tradition">
    <button type="button" data-filter="" aria-pressed="true">All</button>
    ${traditions.map((t) => `<button type="button" data-filter="${t}" aria-pressed="false">${TRADITION_LABELS[t]}</button>`).join("")}
  </div>
  <ul class="site-cards">${cards}</ul>
  ${siteMap(sites)}
</section>
<div class="fact-grid">
${Object.keys(facts)
  .map((t) => factBlock(t, facts[t]))
  .join("\n")}
</div>
${(destination.sections ?? [])
  .map(
    (s) =>
      `<section id="${s.id}"><h2>${escapeHtml(s.title)}</h2>${paragraphs(s.paragraphs)}${
        s.list ? `<ul>${s.list.map((l) => `<li>${inline(l)}</li>`).join("")}</ul>` : ""
      }</section>`,
  )
  .join("\n")}
<section id="faq"><h2>Frequently asked questions</h2>${(destination.faq ?? [])
    .map((f) => `<h3>${escapeHtml(f.q)}</h3>${paragraphs([f.a])}`)
    .join("\n")}</section>
<section id="sources" class="sources"><h2>Sources</h2><ul>${(destination.sources ?? [])
    .map(
      (s) =>
        `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.name)}</a></li>`,
    )
    .join("")}</ul></section>
<script src="${prefix}hub.js"></script>`;

  const place = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.summary,
    url: canonical,
    includesAttraction: sites.map((s) => ({
      "@type": "TouristAttraction",
      name: s.name,
      url: `${ctx.siteUrl}/sites/${s.slug}/`,
    })),
  };

  return layout({
    title: `${destination.title ?? destination.name} | Threshold`,
    description: destination.summary,
    canonical,
    prefix,
    draft,
    jsonLd: [place, breadcrumbsLd(ctx.siteUrl, crumbs), faqLd(destination.faq ?? [])],
    body,
    signup: signupBox(ctx.email, prefix, `destination:${destination.slug}`),
  });
}

// Printable etiquette checklist (PRD A4).
export function renderChecklist(checklist, ctx) {
  const prefix = "../../";
  const crumbs = [
    { name: "Home", path: "" },
    { name: checklist.title, path: `checklists/${checklist.slug}/` },
  ];
  const canonical = `${ctx.siteUrl}/checklists/${checklist.slug}/`;
  if (checklist.items.length > 15) {
    throw new Error(`${checklist.slug}: a checklist has at most 15 items (PRD A4)`);
  }
  const related = ctx.sites.filter((s) => checklistFor(s) === checklist.slug);
  const body = `
${breadcrumbNav(crumbs, prefix)}
<header class="guide-header">
  <p class="guide-kicker">Printable checklist</p>
  <h1>${escapeHtml(checklist.title)}</h1>
  <p class="guide-summary">${inline(checklist.summary)}</p>
</header>
<p class="no-print"><button type="button" class="print-btn" data-print>Print this checklist</button></p>
<ol class="checklist">
${checklist.items
  .map(
    (item) => `<li><span class="checklist-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
  <div><strong>${escapeHtml(item.title)}</strong> ${inline(item.text)}</div></li>`,
  )
  .join("\n")}
</ol>
<section class="no-print"><h2>Why it matters</h2>${paragraphs(checklist.why)}</section>
${
  related.length
    ? `<section class="no-print"><h2>Guides that use this checklist</h2><ul>${related
        .map((s) => `<li><a href="../../sites/${s.slug}/">${escapeHtml(s.name)}</a></li>`)
        .join("")}</ul></section>`
    : ""
}
<p class="print-only">Threshold · ${escapeHtml(canonical)}</p>
<script src="${prefix}print.js"></script>`;
  return layout({
    title: `${checklist.title} | Threshold`,
    description: checklist.summary,
    canonical,
    prefix,
    draft: checklist.status !== "published",
    jsonLd: [breadcrumbsLd(ctx.siteUrl, crumbs)],
    body,
    signup: signupBox(ctx.email, prefix, `checklist:${checklist.slug}`),
  });
}

// Adds AVIF and WebP srcsets to an image for the home page results (travel_recommendation.js).
function withSrcset(image, images = {}) {
  const entry = image && images[image.src];
  if (!entry) return image;
  return {
    ...image,
    avif: srcset(image.src, entry, "avif"),
    webp: srcset(image.src, entry, "webp"),
  };
}

// One entry per thing the home page search can find.
export function buildSearchIndex(ctx, legacy) {
  const entries = [];
  const destinationOf = (slug) => ctx.destinations.find((d) => d.slug === slug);
  for (const s of ctx.sites) {
    const d = destinationOf(s.destination);
    entries.push({
      type: "site",
      name: s.name,
      url: `sites/${s.slug}/`,
      summary: s.summary,
      image: s.image,
      draft: s.status !== "published",
      keywords: [
        ...(s.altNames ?? []),
        d.name,
        d.country,
        TRADITION_LABELS[s.tradition],
        s.siteTypeLabel,
        "temple",
        ...(s.keywords ?? []),
      ].filter(Boolean),
    });
  }
  for (const c of ctx.checklists) {
    entries.push({
      type: "checklist",
      name: c.title,
      url: `checklists/${c.slug}/`,
      summary: c.summary,
      draft: c.status !== "published",
      keywords: ["etiquette", "checklist", "dress code", "printable", ...(c.keywords ?? [])],
    });
  }
  for (const d of ctx.destinations) {
    entries.push({
      type: "destination",
      name: d.title ?? d.name,
      url: `destinations/${d.slug}/`,
      summary: d.summary,
      image: d.image,
      draft: d.status !== "published",
      keywords: [d.name, d.country, ...(d.keywords ?? [])],
    });
  }
  // The legacy demo data stays searchable until it is replaced by real guides.
  for (const country of legacy.countries) {
    for (const city of country.cities) {
      entries.push({
        type: "city",
        name: city.name,
        summary: city.description,
        image: city.image,
        keywords: [country.name, "city", "country"],
      });
    }
  }
  for (const t of legacy.temples) {
    if (ctx.sites.some((s) => t.name.startsWith(s.name))) continue;
    entries.push({
      type: "site",
      name: t.name,
      summary: t.description,
      image: t.image,
      keywords: ["temple"],
    });
  }
  for (const b of legacy.beaches) {
    entries.push({
      type: "beach",
      name: b.name,
      summary: b.description,
      image: b.image,
      keywords: ["beach"],
    });
  }
  return entries.map((e) => ({
    ...e,
    image: withSrcset(e.image, ctx.images),
    tokens: {
      name: searchTokens(e.name),
      keywords: searchTokens(e.keywords.join(" ")),
      text: searchTokens(e.summary),
    },
  }));
}

// Pages that are not generated from content/ but belong in the sitemap.
export const STATIC_PAGES = [
  "",
  "about_us.html",
  "contact_us.html",
  "privacy.html",
  "terms.html",
  "disclosure.html",
];

const xmlEscape = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) => `&${{ "&": "amp", "<": "lt", ">": "gt", '"': "quot", "'": "apos" }[c]};`,
  );

// The most recent date any fact on the page was verified, for <lastmod>.
export const lastVerified = (item) =>
  Object.values(item.facts ?? {})
    .map((f) => f.verifiedAt)
    .filter(Boolean)
    .sort()
    .at(-1) ?? null;

// sitemap.xml lists only pages search engines may index: drafts carry noindex and stay out.
export function buildSitemap(ctx) {
  const urls = STATIC_PAGES.map((path) => ({ loc: `${ctx.siteUrl}/${path}` }));
  const groups = [
    ["sites", ctx.sites],
    ["destinations", ctx.destinations],
    ["checklists", ctx.checklists],
  ];
  for (const [dir, items] of groups) {
    for (const item of items) {
      if (item.status !== "published") continue;
      urls.push({ loc: `${ctx.siteUrl}/${dir}/${item.slug}/`, lastmod: lastVerified(item) });
    }
  }
  const entries = urls.map(
    ({ loc, lastmod }) =>
      `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
}

// robots.txt only takes effect at the root of a domain, so it starts working once the site
// moves from GitHub Pages to its own domain.
export function buildRobots(ctx) {
  const base = new URL(`${ctx.siteUrl}/`).pathname;
  return `User-agent: *\nDisallow: ${base}go/\n\nSitemap: ${ctx.siteUrl}/sitemap.xml\n`;
}

// Everything the renderers need, read from content/ and the config files.
export function loadContext() {
  const config = JSON.parse(readFileSync("content/site.json", "utf8"));
  return {
    siteUrl: config.siteUrl.replace(/\/$/, ""),
    sites: readJsonDir("content/sites"),
    destinations: readJsonDir("content/destinations"),
    checklists: readJsonDir("content/checklists"),
    offers: JSON.parse(readFileSync("go/config.json", "utf8")).offers,
    email: config.email,
    experiments: config.experiments ?? {},
    images: loadManifest(),
  };
}

export async function buildAll() {
  const ctx = loadContext();
  for (const item of [...ctx.sites, ...ctx.destinations]) {
    if (item.status === "published") {
      const problems = publishProblems(item, item.requiredFacts ?? REQUIRED_FACTS);
      if (problems.length) {
        throw new Error(`${item.slug} cannot be published: ${problems.join(", ")}`);
      }
    }
  }
  const legacy = JSON.parse(readFileSync("travel_recommendation_api.json", "utf8"));
  const files = new Map();
  for (const site of ctx.sites) {
    files.set(`sites/${site.slug}/index.html`, renderSite(site, ctx));
  }
  for (const destination of ctx.destinations) {
    files.set(`destinations/${destination.slug}/index.html`, renderDestination(destination, ctx));
  }
  for (const checklist of ctx.checklists) {
    files.set(`checklists/${checklist.slug}/index.html`, renderChecklist(checklist, ctx));
  }
  for (const [path, html] of files) {
    files.set(path, await format(html, { parser: "html", printWidth: 100 }));
  }
  files.set("sitemap.xml", buildSitemap(ctx));
  files.set("robots.txt", buildRobots(ctx));
  files.set(
    "search-index.json",
    await format(JSON.stringify(buildSearchIndex(ctx, legacy)), {
      parser: "json",
      printWidth: 100,
    }),
  );
  return files;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = await buildAll();
  if (process.argv.includes("--check")) {
    const stale = [...files].filter(
      ([path, content]) => !existsSync(path) || readFileSync(path, "utf8") !== content,
    );
    if (stale.length) {
      console.error(`Out of date: ${stale.map(([p]) => p).join(", ")}. Run: npm run build`);
      process.exit(1);
    }
    console.log(`${files.size} generated files are up to date.`);
  } else {
    rmSync("sites", { recursive: true, force: true });
    rmSync("destinations", { recursive: true, force: true });
    rmSync("checklists", { recursive: true, force: true });
    for (const [path, content] of files) {
      mkdirSync(path.split("/").slice(0, -1).join("/") || ".", { recursive: true });
      writeFileSync(path, content);
    }
    console.log(`Wrote ${files.size} files.`);
  }
}
