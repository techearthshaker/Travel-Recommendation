// The /go link service. Every partner link on the site goes through /go/?partner=…&offer=…&p=…&pos=…
// so that clicks can be counted and tracking IDs live in one place (go/config.json), never in content.
//
// Config shape:
//   clickEndpoint: URL that receives a click beacon, or null to send nothing.
//   partners[key]: { name, hosts: [allowed hostnames], affiliate: null | { params: {name: value}, subIdParam } }
//   offers[partner][offerId]: https URL on one of that partner's hosts.
// The target URL always comes from the config, never from the query string, so /go cannot be used
// as an open redirect.

const SAFE = /[^a-z0-9-]/g;
export const clean = (value, max = 40) =>
  String(value ?? "")
    .toLowerCase()
    .replace(SAFE, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, max);

export function subId(page, position) {
  return [clean(page) || "unknown", clean(position, 20) || "none"].join("_");
}

export function resolveGoLink(config, params) {
  const partnerKey = params.get("partner") ?? "";
  const offerId = params.get("offer") ?? "";
  const partner = Object.hasOwn(config.partners, partnerKey) ? config.partners[partnerKey] : null;
  if (!partner) return { error: "unknown-partner" };

  const offers = Object.hasOwn(config.offers, partnerKey) ? config.offers[partnerKey] : {};
  const target = Object.hasOwn(offers, offerId) ? offers[offerId] : null;
  if (!target) return { error: "unknown-offer", partner };

  let url;
  try {
    url = new URL(target);
  } catch {
    return { error: "bad-config", partner };
  }
  if (url.protocol !== "https:" || !partner.hosts.includes(url.hostname)) {
    return { error: "bad-config", partner };
  }

  const click = {
    partner: partnerKey,
    offer: offerId,
    page: clean(params.get("p")) || "unknown",
    position: clean(params.get("pos"), 20) || "none",
    subId: subId(params.get("p"), params.get("pos")),
  };
  if (partner.affiliate) {
    for (const [name, value] of Object.entries(partner.affiliate.params ?? {})) {
      url.searchParams.set(name, value);
    }
    if (partner.affiliate.subIdParam)
      url.searchParams.set(partner.affiliate.subIdParam, click.subId);
  }
  return { url: url.href, partner, click };
}

export function sendClick(
  endpoint,
  click,
  beacon = globalThis.navigator?.sendBeacon?.bind(globalThis.navigator),
) {
  if (!endpoint || !beacon) return false;
  return beacon(endpoint, JSON.stringify({ ...click, at: new Date().toISOString() }));
}

async function run() {
  const status = document.getElementById("goStatus");
  const fallback = document.getElementById("goFallback");
  let config;
  try {
    const response = await fetch(new URL("config.json", import.meta.url), { cache: "no-store" });
    config = await response.json();
  } catch {
    status.textContent = "Sorry, this link is not working right now.";
    return;
  }

  const result = resolveGoLink(config, new URLSearchParams(location.search));
  if (result.error) {
    status.textContent =
      result.error === "unknown-partner"
        ? "Sorry, we don't recognise this link."
        : `Sorry, this ${result.partner.name} offer is no longer available.`;
    document.title = "Link not available";
    return;
  }

  sendClick(config.clickEndpoint, result.click);
  status.textContent = `Taking you to ${result.partner.name}…`;
  fallback.href = result.url;
  fallback.textContent = `Continue to ${result.partner.name}`;
  fallback.hidden = false;
  location.replace(result.url);
}

if (typeof document !== "undefined") run();
