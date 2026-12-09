const API_URL = "travel_recommendation_api.json";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

function escapeHtml(text) {
  return String(text).replace(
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

function cardHtml(place) {
  // Older entries only have imageUrl and no credit; they are being replaced with licensed images.
  const image = place.image || { src: place.imageUrl, alt: place.name };
  return `<div class="card">
    <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" width="500" height="300" loading="lazy" />
    ${image.credit ? photoCredit(image) : ""}
    <div class="inner">
      <h3>${escapeHtml(place.name)}</h3>
      <p>${escapeHtml(place.description)}</p>
      <button type="button">Visit</button>
    </div>
  </div>`;
}

function showRecommended(data) {
  const resultDiv = document.getElementById("result");
  if (data.length === 0) {
    resultDiv.innerHTML = "<p>No Recommendation Result</p>";
    return;
  }
  const places = data.flatMap((item) => ("cities" in item ? item.cities : [item]));
  resultDiv.innerHTML = places.map(cardHtml).join("");
}

// The search bar only exists on the home page; this script is also loaded by other pages.
if (searchBtn && clearBtn) {
  searchBtn.addEventListener("click", () => {
    const query = searchInput.value;

    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        console.log("fetched data", data);
        const _query = query.toLowerCase();
        const recommended = [];
        if (["beach", "beaches"].includes(_query)) {
          recommended.push(...data.beaches);
        } else if (["temple", "temples"].includes(_query)) {
          recommended.push(...data.temples);
        } else if (["country", "countries"].includes(_query)) {
          recommended.push(...data.countries);
        } else {
          console.log("No recommend data");
        }
        showRecommended(recommended);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Enter keywork like beaches, temples or countries";
  });
}
