// Site search (PRD B1). Runs in the browser over search-index.json, and in Node for tests and the
// build. Matches every word of the query (AND), tolerates one typo per word, and ignores filler
// words such as "in" or "the".

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "at",
  "best",
  "for",
  "from",
  "in",
  "near",
  "of",
  "on",
  "or",
  "the",
  "to",
  "visit",
  "visiting",
  "what",
  "where",
]);

// Plural and variant words that should match the same thing.
const SYNONYMS = {
  countries: "country",
  cities: "city",
  beaches: "beach",
  temples: "temple",
  shrines: "shrine",
  monasteries: "monastery",
  wats: "temple",
  wat: "temple",
};

export function normalise(word) {
  const w = word.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  if (SYNONYMS[w]) return SYNONYMS[w];
  if (w.length > 4 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function searchTokens(text) {
  return [
    ...new Set(
      String(text ?? "")
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean)
        .map(normalise)
        .filter((w) => !STOP_WORDS.has(w)),
    ),
  ];
}

// Damerau-Levenshtein distance, stopping early once it is over 1.
export function withinOneEdit(a, b) {
  if (a === b) return true;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0;
  while (i < la && i < lb && a[i] === b[i]) i++;
  if (la === lb) {
    // One substitution, or one swap of neighbouring letters.
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  // One insertion or deletion.
  return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

function matchScore(queryWord, tokens) {
  let best = 0;
  for (const token of tokens) {
    if (token === queryWord) return 3;
    if (queryWord.length >= 3 && token.startsWith(queryWord)) best = Math.max(best, 2);
    else if (queryWord.length >= 4 && withinOneEdit(queryWord, token)) best = Math.max(best, 1);
  }
  return best;
}

const FIELD_WEIGHTS = { name: 3, keywords: 2, text: 1 };

export function search(index, query, { limit = 20 } = {}) {
  const words = searchTokens(query);
  if (words.length === 0) return [];
  const results = [];
  for (const entry of index) {
    let total = 0;
    let matchedAll = true;
    for (const word of words) {
      let best = 0;
      for (const [field, weight] of Object.entries(FIELD_WEIGHTS)) {
        best = Math.max(best, matchScore(word, entry.tokens[field] ?? []) * weight);
      }
      if (best === 0) {
        matchedAll = false;
        break;
      }
      total += best;
    }
    if (matchedAll) results.push({ entry, score: total - (entry.draft ? 0.5 : 0) });
  }
  return (
    results
      // On a tie, the entry whose name has fewer words ranks first: more of its name matched, so it is
      // the more specific result (the Kyoto hub before a Nara hub that mentions Kyoto).
      .sort(
        (a, b) =>
          b.score - a.score ||
          (a.entry.tokens.name?.length ?? 0) - (b.entry.tokens.name?.length ?? 0) ||
          a.entry.name.localeCompare(b.entry.name),
      )
      .slice(0, limit)
      .map((r) => r.entry)
  );
}
