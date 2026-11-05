import { readFileSync } from "node:fs";
import path from "node:path";
import { slugify } from "./slug";

/**
 * Build-time reading of the docs sources (`src/docs/content/<slug>.mdx`) for
 * the "On this page" rail and the search index. This runs only while the site
 * is built; nothing here reaches the browser.
 *
 * The .mdx files follow a few rules so this stays a small line reader:
 * `## ` and `### ` start headings, code sits in ``` fences, and components
 * keep their text in children or in title / q / caption / head attributes.
 */

const CONTENT_DIR = path.join(process.cwd(), "src", "docs", "content");

export type Heading = { id: string; text: string };

export type SearchSection = {
  /** The h2 id, or "" for the text above the first h2. */
  id: string;
  heading: string;
  text: string;
};

function source(slug: string): string {
  return readFileSync(path.join(CONTENT_DIR, `${slug}.mdx`), "utf8");
}

/** Markdown and MDX inline syntax to plain text. */
export function plain(md: string): string {
  return (
    md
      // Keep the readable attributes of components (titles, questions, captions, table heads).
      .replace(/<[A-Za-z][^>]*>/g, (tag) => {
        const kept: string[] = [];
        for (const m of tag.matchAll(/\b(title|q|caption)="([^"]*)"/g)) kept.push(m[2]);
        const head = tag.match(/\bhead=\{\[([^\]]*)\]\}/);
        if (head) for (const m of head[1].matchAll(/"([^"]*)"/g)) kept.push(m[1]);
        return ` ${kept.join(" ")} `;
      })
      .replace(/<\/[A-Za-z][^>]*>/g, " ")
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/`/g, "")
      // Emphasis is written with * only, so underscores in names survive.
      .replace(/\*/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

type Block = { heading: string; level: 2 | 3 | 0; lines: string[] };

/** Splits a page into the intro and one block per h2 (h3s stay inside their h2). */
function blocks(slug: string): Block[] {
  const out: Block[] = [{ heading: "", level: 0, lines: [] }];
  let fenced = false;
  for (const line of source(slug).split("\n")) {
    if (line.trimStart().startsWith("```")) {
      fenced = !fenced;
      continue;
    }
    if (!fenced && /^(import|export)\s/.test(line)) continue;
    const h2 = !fenced && line.match(/^##\s+(.+?)\s*$/);
    if (h2) {
      out.push({ heading: plain(h2[1]), level: 2, lines: [] });
      continue;
    }
    const h3 = !fenced && line.match(/^###\s+(.+?)\s*$/);
    out[out.length - 1].lines.push(h3 ? plain(h3[1]) + "." : line);
  }
  return out;
}

/** Every heading id on a page (h2 and h3), to find duplicates. */
function allIds(slug: string): string[] {
  let fenced = false;
  const ids: string[] = [];
  for (const line of source(slug).split("\n")) {
    if (line.trimStart().startsWith("```")) fenced = !fenced;
    const m = !fenced && line.match(/^#{2,3}\s+(.+?)\s*$/);
    if (m) ids.push(slugify(plain(m[1])));
  }
  return ids;
}

/** The page's h2s, for the "On this page" rail. Fails the build on a duplicate id. */
export function headings(slug: string): Heading[] {
  const ids = allIds(slug);
  const dup = ids.find((id, i) => ids.indexOf(id) !== i);
  if (dup) throw new Error(`docs/${slug}: two headings make the id "${dup}"; reword one.`);
  return blocks(slug)
    .filter((b) => b.level === 2)
    .map((b) => ({ id: slugify(b.heading), text: b.heading }));
}

/** The page as search sections: the intro, then each h2 with its text. */
export function searchSections(slug: string): SearchSection[] {
  return blocks(slug)
    .map((b) => ({
      id: b.level === 2 ? slugify(b.heading) : "",
      heading: b.heading,
      text: plain(b.lines.join("\n")),
    }))
    .filter((s) => s.heading || s.text);
}
