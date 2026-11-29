/**
 * Docs search: the index format and the matching. The index is built with
 * the site (src/app/docs/search-index.json/route.ts); this file runs in the
 * browser. The docs are small, so a few hundred lines do what a search
 * library would:
 *
 * - words are cut to a rough stem, so "restarting", "restarted" and
 *   "restarts" all find "restart";
 * - words like "how", "do" and "the" are dropped from the query;
 * - a word can also find what the docs call it ("uninstall" finds "remove",
 *   "dark mode" finds "Appearance");
 * - a short typo is forgiven ("permision"), and a run-together word is split
 *   ("crashloop");
 * - the last word matches as a prefix while it's being typed;
 * - a section that matches most of the words still shows, ranked below the
 *   ones that match them all, so a long question doesn't come back empty.
 *
 * Ranking is BM25 over each section's text, plus a boost for matches in the
 * section heading and the page title. Rare words count for more than common
 * ones, so "numprocs" lands on the one section that explains it.
 */

export type SearchDoc = {
  title: string;
  group: string;
  href: string;
  sections: { id: string; heading: string; text: string }[];
};

export type SearchResult = {
  /** Unique per result (FAQ questions share their h2's anchor). */
  key: string;
  href: string;
  page: string;
  /** The section heading, or "" for the top of the page. */
  heading: string;
  /** A short piece of text around the first match. */
  snippet: string;
  /** The stems that matched, for highlighting. */
  terms: string[];
  score: number;
};

/* ---------- words ---------- */

const STOPWORDS = new Set(
  (
    "a an and are as at be been but by can could did do does doing for from get got has have " +
    "how i if in into is it its me my of on or our should so than that the their them then " +
    "there these they this to up use using was we what when where which while who why will " +
    "with would you your not no"
  ).split(" "),
);

/** Lower case, accents and apostrophes gone: "Isn’t" becomes "isnt". */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "");
}

/** A rough English stem, the same for the docs and the query. */
export function stem(word: string): string {
  let w = word;
  if (w.length <= 3) return w;
  if (w.endsWith("ies") && w.length > 4) w = `${w.slice(0, -3)}y`;
  else if (w.endsWith("sses")) w = w.slice(0, -2);
  else if (/(x|z|ch|sh|ss)es$/.test(w)) w = w.slice(0, -2);
  else if (w.endsWith("s") && !/(ss|us|is)$/.test(w)) w = w.slice(0, -1);
  if (w.endsWith("ing") && w.length > 5) w = w.slice(0, -3);
  else if (w.endsWith("ed") && w.length > 4) w = w.slice(0, -2);
  // "runn" -> "run", "stopp" -> "stop", but not "install" or "process".
  if (/([^aeiouls])\1$/.test(w)) w = w.slice(0, -1);
  return w;
}

function tokens(text: string): string[] {
  return normalize(text).split(/[^a-z0-9]+/).filter(Boolean);
}

/**
 * What a reader may type, mapped to what the docs say. Both sides are
 * stemmed when this loads, so write them as plain words.
 */
const ALIASES: Record<string, string[]> = {
  uninstall: ["remove", "delete"],
  delete: ["remove"],
  upgrade: ["update"],
  dark: ["appearance", "theme"],
  light: ["appearance", "theme"],
  theme: ["appearance"],
  mode: ["appearance"],
  hotkey: ["shortcut", "keyboard"],
  keybinding: ["shortcut", "keyboard"],
  key: ["shortcut", "keyboard"],
  gatekeeper: ["unsigned", "anyway", "privacy"],
  quarantine: ["unsigned", "anyway"],
  unidentified: ["unsigned", "anyway"],
  notarized: ["unsigned", "signed"],
  damaged: ["unsigned", "anyway"],
  tail: ["log", "follow"],
  follow: ["log"],
  output: ["log", "stdout"],
  console: ["log"],
  kill: ["stop"],
  terminate: ["stop"],
  start: ["launch"],
  startup: ["login", "launch"],
  boot: ["login", "launch"],
  autostart: ["autostart", "login", "launch"],
  supervisor: ["supervisord"],
  conf: ["config"],
  configuration: ["config"],
  ini: ["config"],
  file: ["config"],
  mac: ["macos"],
  osx: ["macos"],
  ubuntu: ["linux"],
  fedora: ["linux"],
  debian: ["linux", "deb"],
  alert: ["notification", "notify"],
  notify: ["notification"],
  notification: ["notify"],
  error: ["fatal", "issue", "fail"],
  fail: ["fatal"],
  crash: ["fatal", "crash"],
  broken: ["fatal", "fail"],
  sock: ["socket"],
  eacces: ["permission"],
  denied: ["permission"],
  sudo: ["root"],
  admin: ["root"],
  pass: ["password"],
  auth: ["password", "username"],
  credential: ["password", "username"],
  tray: ["menu", "icon"],
  menubar: ["menu", "bar"],
  popup: ["popover"],
  window: ["popover", "dashboard"],
  restore: ["backup"],
  undo: ["backup", "restore"],
  history: ["history", "state"],
  cost: ["free", "price"],
  price: ["free"],
  license: ["licence", "open", "source"],
  gpl: ["agpl", "licence"],
  mit: ["licence"],
  github: ["source"],
};

const aliases: Map<string, string[]> = new Map(
  Object.entries(ALIASES).map(([k, v]) => [stem(k), v.map((w) => stem(w))]),
);

/* ---------- the prepared index ---------- */

type Section = {
  doc: SearchDoc;
  id: string;
  heading: string;
  text: string;
  title: Set<string>;
  head: Set<string>;
  /** How often each stem occurs in the text. */
  tf: Map<string, number>;
  length: number;
};

type Prepared = {
  sections: Section[];
  /** Every stem in the docs, with the number of sections it's in. */
  df: Map<string, number>;
  /** The stems sorted, for prefix and typo lookups. */
  vocab: string[];
  avgLength: number;
};

const prepared = new WeakMap<SearchDoc[], Prepared>();

function withStems(words: string[]): Set<string> {
  return new Set(words.flatMap((w) => [w, stem(w)]));
}

function prepare(index: SearchDoc[]): Prepared {
  const cached = prepared.get(index);
  if (cached) return cached;
  const sections: Section[] = [];
  const df = new Map<string, number>();
  for (const doc of index) {
    const title = withStems(tokens(doc.title));
    for (const s of doc.sections) {
      const head = withStems(tokens(s.heading));
      const raw = tokens(s.text);
      const tf = new Map<string, number>();
      // Each word counts under its stem, and under itself when that differs,
      // so "windows" can find "Windows" ahead of "window".
      for (const w of raw) {
        const st = stem(w);
        tf.set(st, (tf.get(st) ?? 0) + 1);
        if (st !== w) tf.set(w, (tf.get(w) ?? 0) + 1);
      }
      const words = raw;
      const all = new Set([...title, ...head, ...tf.keys()]);
      for (const w of all) df.set(w, (df.get(w) ?? 0) + 1);
      sections.push({ doc, id: s.id, heading: s.heading, text: s.text, title, head, tf, length: words.length });
    }
  }
  const avgLength = sections.reduce((n, s) => n + s.length, 0) / Math.max(1, sections.length);
  const p = { sections, df, vocab: [...df.keys()].sort(), avgLength };
  prepared.set(index, p);
  return p;
}

/* ---------- reading the query ---------- */

/** One word of the query and the stems that may stand for it, each with a weight. */
type Term = Map<string, number>;

/** Edit distance with swaps, stopping early once it's above `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let best = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      best = Math.min(best, d[i][j]);
    }
    if (best > max) return max + 1;
  }
  return d[a.length][b.length];
}

function add(term: Term, word: string, weight: number) {
  if ((term.get(word) ?? 0) < weight) term.set(word, weight);
}

/** The stems a query word may match: itself, its aliases, prefixes and near spellings. */
function expand(word: string, p: Prepared, last: boolean): Term {
  const term: Term = new Map();
  const s = stem(word);
  // The exact word first; its stem ("windows" -> "window") a little behind.
  if (p.df.has(word)) add(term, word, 1);
  if (p.df.has(s)) add(term, s, word === s ? 1 : 0.85);
  for (const a of aliases.get(s) ?? []) if (p.df.has(a)) add(term, a, 0.8);
  // A word still being typed, or a short form ("notif", "config"), matches as a prefix.
  if (word.length >= 3 && (last || term.size === 0)) {
    for (const v of p.vocab) if (v !== s && v.startsWith(word)) add(term, v, last ? 0.8 : 0.6);
  }
  // A typo: one change for a short word, two for a long one.
  if (term.size === 0 && word.length >= 4) {
    const max = word.length >= 8 ? 2 : 1;
    for (const v of p.vocab) {
      const d = distance(s, v, max);
      if (d <= max) add(term, v, d === 1 ? 0.6 : 0.45);
    }
    // A misspelt alias: "uninstal" is near "uninstall", which means "remove".
    for (const [k, targets] of aliases) {
      const d = distance(s, k, max);
      if (d <= max) for (const t of targets) if (p.df.has(t)) add(term, t, d === 1 ? 0.55 : 0.4);
    }
  }
  return term;
}

/** "crashloop" -> "crash" + "loop", when both halves are in the docs. */
function split(word: string, p: Prepared): string[] | null {
  for (let i = 3; i <= word.length - 3; i++) {
    const a = word.slice(0, i);
    const b = word.slice(i);
    if (p.df.has(stem(a)) && p.df.has(stem(b))) return [a, b];
  }
  return null;
}

function readQuery(query: string, p: Prepared): Term[] {
  const raw = tokens(query);
  const kept = raw.filter((w) => !STOPWORDS.has(w));
  const words = kept.length > 0 ? kept : raw;
  const terms: Term[] = [];
  words.forEach((w, i) => {
    const last = i === words.length - 1 && !/\s$/.test(query);
    const t = expand(w, p, last);
    const parts = t.size === 0 ? split(w, p) : null;
    if (parts) for (const part of parts) terms.push(expand(part, p, false));
    else terms.push(t);
  });
  return terms;
}

/* ---------- ranking ---------- */

const K1 = 1.2;
const B = 0.75;
const HEADING_BOOST = 2.5;
const TITLE_BOOST = 1.2;

/**
 * A piece of a section's text around the first match, cut at whole words,
 * with "…" where it was cut.
 */
export function snippetAround(raw: string, stems: string[], radius = 70): string {
  // List items reach the index as " - item"; the dash means nothing out of its list.
  const text = raw.replace(/(^|\s)[-*] /g, "$1");
  const lower = normalize(text);
  let at = -1;
  for (const s of stems) {
    const m = new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).exec(lower);
    if (m && (at < 0 || m.index < at)) at = m.index;
  }
  // normalize() drops apostrophes, so the index can run a few characters
  // ahead of the original text; the radius absorbs it.
  let start = at < 0 ? 0 : Math.max(0, at - radius);
  let end = Math.min(text.length, at < 0 ? radius * 2 : at + radius * 1.5);
  // Never start or stop in the middle of a word.
  if (start > 0) start = text.indexOf(" ", start) + 1 || start;
  if (end < text.length) end = text.lastIndexOf(" ", end) > start ? text.lastIndexOf(" ", end) : end;
  let piece = text.slice(start, end).trim();
  if (end < text.length) piece = `${piece.replace(/[\s.,;:!?]+$/, "")}…`;
  return start > 0 ? `…${piece}` : piece;
}

/** The best sections for a query, best first. */
export function search(index: SearchDoc[], query: string, limit = 8): SearchResult[] {
  const p = prepare(index);
  const terms = readQuery(query, p).filter((t) => t.size > 0);
  const asked = readQuery(query, p).length;
  if (asked === 0 || terms.length === 0) return [];
  // Most of the words have to match: all of one or two, two of three, and so on.
  const needed = asked <= 2 ? asked : Math.ceil(asked * 0.6);
  const n = p.sections.length;
  const idf = (w: string) => {
    const df = p.df.get(w) ?? 0;
    return Math.log(1 + (n - df + 0.5) / (df + 0.5));
  };

  const results: SearchResult[] = [];
  for (const [i, s] of p.sections.entries()) {
    let score = 0;
    let matched = 0;
    const hits: string[] = [];
    let allInTitle = true;
    for (const term of terms) {
      let best = 0;
      let bestWord = "";
      let inTitle = false;
      for (const [w, weight] of term) {
        const tf = s.tf.get(w) ?? 0;
        const body = tf === 0 ? 0 : (tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * s.length) / p.avgLength));
        const head = s.head.has(w) ? HEADING_BOOST : 0;
        const title = s.title.has(w) ? TITLE_BOOST : 0;
        const value = weight * idf(w) * (body + head + title);
        if (title > 0) inTitle = true;
        if (value > best) {
          best = value;
          bestWord = w;
        }
      }
      if (!inTitle) allInTitle = false;
      if (best > 0) {
        matched++;
        score += best;
        hits.push(bestWord);
      }
    }
    if (matched < needed) continue;
    // Matching every word beats matching most of them.
    score *= (matched / asked) ** 2;
    // A query that names a page lands on the top of that page first.
    if (!s.id && allInTitle && matched === asked) score *= 1.6;
    // The guides go over the same ground as the Visor pages; on a tie of words, the Visor page wins.
    if (s.doc.group === "Guides") score *= 0.6;
    results.push({
      key: `${s.doc.href}#${s.id}:${i}`,
      href: s.id ? `${s.doc.href}#${s.id}` : s.doc.href,
      page: s.doc.title,
      heading: s.heading,
      snippet: snippetAround(s.text, hits),
      terms: hits,
      score,
    });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
