/**
 * Docs search: the index format and the matching. The index is built with
 * the site (src/app/docs/search-index.json/route.ts); this file runs in the
 * browser. A handful of pages needs no search library: every section is
 * checked for every word of the query.
 */

export type SearchDoc = {
  title: string;
  group: string;
  href: string;
  sections: { id: string; heading: string; text: string }[];
};

export type SearchResult = {
  /** Unique per result; also the option's DOM id suffix. */
  key: string;
  href: string;
  page: string;
  /** The section heading, or "" for the top of the page. */
  heading: string;
  /** A short piece of text around the first match. */
  snippet: string;
  score: number;
};

function words(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
}

function count(haystack: string, needle: string): number {
  let n = 0;
  for (let i = haystack.indexOf(needle); i >= 0; i = haystack.indexOf(needle, i + needle.length)) n++;
  return n;
}

function snippetAround(text: string, needle: string, radius = 70): string {
  const at = text.toLowerCase().indexOf(needle);
  if (at < 0) return text.length > radius * 2 ? `${text.slice(0, radius * 2).trimEnd()}…` : text;
  const start = Math.max(0, at - radius);
  const end = Math.min(text.length, at + needle.length + radius);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

/** Sections that contain every word of the query, best first. */
export function search(index: SearchDoc[], query: string, limit = 8): SearchResult[] {
  const ws = words(query);
  if (ws.length === 0) return [];
  const results: SearchResult[] = [];
  for (const doc of index) {
    const title = doc.title.toLowerCase();
    for (const s of doc.sections) {
      const heading = s.heading.toLowerCase();
      const text = s.text.toLowerCase();
      let score = 0;
      let all = true;
      for (const w of ws) {
        const inTitle = title.includes(w);
        const inHeading = heading.includes(w);
        const inText = count(text, w);
        if (!inTitle && !inHeading && inText === 0) {
          all = false;
          break;
        }
        score += (inTitle ? 8 : 0) + (inHeading ? 5 : 0) + Math.min(inText, 5);
      }
      if (!all) continue;
      // A query that names a page lands on the top of that page first.
      if (!s.id) score += ws.every((w) => title.includes(w)) ? 7 : 1;
      results.push({
        key: `${doc.href}#${s.id}`,
        href: s.id ? `${doc.href}#${s.id}` : doc.href,
        page: doc.title,
        heading: s.heading,
        snippet: snippetAround(s.text, ws.find((w) => text.includes(w)) ?? ws[0]),
        score,
      });
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
