import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { OUT, routes } from "./site";

/** The built page for a route, read straight from out/. */
function html(route: string): string {
  return readFileSync(path.join(OUT, route, "index.html"), "utf8");
}

/** Every docs page and guide, without the two home pages. */
function articles(): string[] {
  return routes().filter((r) => /^\/(docs|guides)\/./.test(r));
}

function jsonLd(page: string): Record<string, unknown>[] {
  return [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (m) => JSON.parse(m[1]),
  );
}

function types(data: Record<string, unknown>[]): string[] {
  return data.flatMap((d) =>
    ((d["@graph"] as Record<string, unknown>[] | undefined) ?? [d]).map((t) => String(t["@type"])),
  );
}

test("titles and descriptions are unique and fit in a search result", () => {
  const seen = { titles: new Set<string>(), descriptions: new Set<string>() };
  for (const route of routes()) {
    const page = html(route);
    const title = page.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    const description = page.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    expect(title.length, `${route} title "${title}"`).toBeGreaterThan(0);
    expect(title.length, `${route} title "${title}"`).toBeLessThanOrEqual(65);
    expect(description.length, `${route} description`).toBeGreaterThanOrEqual(70);
    expect(description.length, `${route} description`).toBeLessThanOrEqual(160);
    expect(seen.titles.has(title), `${route} repeats the title "${title}"`).toBe(false);
    expect(seen.descriptions.has(description), `${route} repeats a description`).toBe(false);
    seen.titles.add(title);
    seen.descriptions.add(description);
  }
});

test("every route has valid structured data", () => {
  for (const route of routes()) {
    const data = jsonLd(html(route));
    expect(data.length, `${route} has no JSON-LD`).toBeGreaterThan(0);
    for (const d of data) expect(d["@context"]).toBe("https://schema.org");
    const t = types(data);
    if (route === "/") expect(t).toEqual(expect.arrayContaining(["WebSite", "SoftwareApplication"]));
    else if (route === "/docs/" || route === "/guides/") expect(t).toContain("BreadcrumbList");
    else expect(t).toEqual(expect.arrayContaining(["TechArticle", "BreadcrumbList"]));
  }
});

test("llms.txt links every docs page and guide, and llms-full.txt holds them", () => {
  const index = readFileSync(path.join(OUT, "llms.txt"), "utf8");
  const full = readFileSync(path.join(OUT, "llms-full.txt"), "utf8");
  expect(index.startsWith("# Visor\n")).toBe(true);
  for (const route of articles()) {
    expect(index, `llms.txt is missing ${route}`).toContain(`https://getvisor.dev${route})`);
    expect(full, `llms-full.txt is missing ${route}`).toContain(`Source: https://getvisor.dev${route}`);
  }
  // Components are turned into Markdown, not left as JSX.
  expect(full).not.toMatch(/<(Shot|Table|Note|Faq|Q|MenuBarIcons)\b/);
  // Shell lines starting with "export" stay in code blocks.
  expect(full).toContain("export VISOR_TOKEN=<token>\ncodex mcp add visor");
  // A Note's body stays inside its blockquote.
  expect(full).toContain("> **The AppImage on Ubuntu 23.10 and later**\n>\n> Ubuntu 23.10 and later");
});

test("each docs page has a Markdown copy, linked from its head", () => {
  for (const route of articles()) {
    const md = readFileSync(path.join(OUT, route, "index.md"), "utf8");
    expect(md, `${route}index.md`).toMatch(/^# .+\n\n> .+\n\nSource: https:\/\/getvisor\.dev/);
    expect(md).not.toMatch(/<(Shot|Table|Note|Faq|Q|MenuBarIcons)\b/);
    expect(html(route)).toContain(
      `<link rel="alternate" type="text/markdown" href="https://getvisor.dev${route}index.md"/>`,
    );
  }
});

test("robots.txt lets every crawler in and points to the sitemap", () => {
  const robots = readFileSync(path.join(OUT, "robots.txt"), "utf8");
  expect(robots).toContain("User-agent: *\nContent-Signal: search=yes, ai-input=yes\nAllow: /\n");
  expect(robots).not.toMatch(/Disallow:\s*\//);
  expect(robots).toContain("Sitemap: https://getvisor.dev/sitemap.xml");
});

test("security.txt names a contact and hasn't expired", () => {
  const txt = readFileSync(path.join(OUT, ".well-known", "security.txt"), "utf8");
  expect(txt).toContain("Contact: https://github.com/touhidurabir/visor/security/advisories/new");
  expect(txt).toContain("Policy: https://github.com/touhidurabir/visor/security/policy");
  const expires = new Date(txt.match(/^Expires: (.+)$/m)?.[1] ?? "");
  expect(expires.getTime()).toBeGreaterThan(Date.now());
});

test("each docs page shares its own card, and the home page the main one", () => {
  expect(html("/")).toContain('<meta property="og:image" content="https://getvisor.dev/og.png"/>');
  for (const route of articles()) {
    const page = html(route);
    expect(page, route).toContain(`<meta property="og:image" content="https://getvisor.dev${route}og.png"/>`);
    expect(page, route).toContain('<meta property="og:type" content="article"/>');
    expect(readFileSync(path.join(OUT, route, "og.png")).subarray(1, 4).toString(), route).toBe("PNG");
  }
});
