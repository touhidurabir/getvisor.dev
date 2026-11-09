import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { OUT, htmlFiles } from "./site";

/** The file a site path would be served from, the way the static server finds it. */
function fileFor(urlPath: string): string | null {
  const clean = decodeURIComponent(urlPath);
  const direct = path.join(OUT, clean);
  if (clean.endsWith("/")) {
    const index = path.join(direct, "index.html");
    return existsSync(index) ? index : null;
  }
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  if (existsSync(`${direct}.html`)) return `${direct}.html`;
  return null;
}

function ids(html: string): Set<string> {
  return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
}

// Crawls out/ and fails on any internal link to a missing page or a missing #anchor.
test("every internal link and #anchor in out/ resolves", () => {
  const broken: string[] = [];
  const cache = new Map<string, Set<string>>();
  const idsOf = (file: string) => {
    if (!cache.has(file)) cache.set(file, ids(readFileSync(file, "utf8")));
    return cache.get(file)!;
  };

  const files = htmlFiles();
  expect(files.length).toBeGreaterThan(10);
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    const from = "/" + path.relative(OUT, file).replace(/index\.html$/, "");
    for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) continue; // other sites, mailto:
      const url = new URL(href.replace(/&amp;/g, "&"), `http://site${from}`);
      const target = href.startsWith("#") ? file : fileFor(url.pathname);
      if (!target) {
        broken.push(`${from}: ${href} (no page)`);
        continue;
      }
      const anchor = decodeURIComponent(url.hash.slice(1));
      if (anchor && target.endsWith(".html") && !idsOf(target).has(anchor)) {
        broken.push(`${from}: ${href} (no #${anchor})`);
      }
    }
  }
  expect(broken).toEqual([]);
});
