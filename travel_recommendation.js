// Home page search (PRD B1): typo-tolerant search over search-index.json, built by
// scripts/build-site.js from the site guides, destination hubs and the legacy demo data.
import { search } from "./search.js";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultDiv = document.getElementById("result");

export function escapeHtml(text) {
  return String(text ?? "").replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch],
  );
}

function photoCredit(image) {
  const license = image.licenseUrl
    ? `<a href="${escapeHtml(image.licenseUrl)}" target="_blank" rel="noopener">${escapeHtml(image.license)}</a>`
    : escapeHtml(image.license);
  return `<p class="photo-credit">
    Photo: <a href="${escapeHtml(image.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(image.credit)}</a>, ${license}
  </p>`;
}

// AVIF and WebP copies come from the search index (scripts/build-images.js); the JPEG is the
// fallback for older browsers.
function pictureHtml(image) {
  const img = `<img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" width="500" height="300" loading="lazy" decoding="async" />`;
  const sizes = "(max-width: 720px) 100vw, 500px";
  const sources = ["avif", "webp"]
    .filter((ext) => image[ext])
    .map(
      (ext) => `<source type="image/${ext}" srcset="${escapeHtml(image[ext])}" sizes="${sizes}" />`,
    )
    .join("");
  return sources ? `<picture>${sources}${img}</picture>` : img;
}

function cardHtml(entry) {
  const { image } = entry;
  const badge = entry.draft ? '<span class="badge">Draft</span>' : "";
  const link = entry.url
    ? `<a class="visit" href="${escapeHtml(entry.url)}">${entry.type === "destination" ? "Plan your visit" : "Read the guide"}</a>`
    : "";
  return `<div class="card">
    ${image ? `${pictureHtml(image)}${photoCredit(image)}` : ""}
    <div class="inner">
      <h3>${escapeHtml(entry.name)}${badge}</h3>
      <p>${escapeHtml(entry.summary)}</p>
      ${link}
    </div>
  </div>`;
}

let indexPromise;
const loadIndex = () =>
  (indexPromise ??= fetch("search-index.json").then((response) => {
    if (!response.ok) throw new Error(`search index: HTTP ${response.status}`);
    return response.json();
  }));

async function runSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    resultDiv.innerHTML =
      "<p>Type a temple, city, country or tradition, such as “angkor” or “temples in kyoto”.</p>";
    return;
  }
  try {
    const results = search(await loadIndex(), query);
    resultDiv.innerHTML = results.length
      ? results.map(cardHtml).join("")
      : `<p>No results for “${escapeHtml(query)}”. Try a site, a city or a country.</p>`;
  } catch (error) {
    console.error(error);
    resultDiv.innerHTML = "<p>Search is not available right now. Please try again later.</p>";
  }
}

if (searchBtn && clearBtn) {
  searchBtn.addEventListener("click", runSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") runSearch();
  });
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    resultDiv.innerHTML = "";
  });
}
