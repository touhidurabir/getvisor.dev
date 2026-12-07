import { type DocEntry, guidePages } from "@/docs/nav";
import { site } from "@/site.config";
import { shotSrc, type ShotName } from "@/docs/shots";
import { firstPublished, lastModified, pageSources } from "./lastmod";
import { OG_IMAGE, SITE_DESCRIPTION, ogImageFor } from "./metadata";

/**
 * Schema.org structured data (JSON-LD) for search engines and AI answers.
 * Everything here describes what the visible page already says; the version
 * and download links come from site.config, so they appear once they're set.
 */

type Thing = Record<string, unknown>;

/** AGPL-3.0, version 3 or any later version, as SPDX names it. */
const LICENSE = "https://spdx.org/licenses/AGPL-3.0-or-later.html";

const abs = (path: string) => new URL(path, site.url).toString();

const WEBSITE_ID = abs("/#website");
const APP_ID = abs("/#app");
const MAKER_ID = abs("/#maker");
const SOURCE_ID = abs("/#source");

/** The person who makes Visor, described once and referred to by id. */
const maker: Thing = {
  "@type": "Person",
  "@id": MAKER_ID,
  name: site.maker.name,
  url: site.maker.url,
  image: abs(site.maker.photo),
  jobTitle: site.maker.jobTitle,
  description: `${site.maker.jobTitle} in Dhaka, Bangladesh, and the maker of Visor.`,
  sameAs: [site.maker.url, ...site.maker.profiles],
};

/** Real Visor windows, in the light theme, for the app's screenshot list. */
const SCREENSHOTS: { name: ShotName; caption: string }[] = [
  { name: "popover", caption: "The Visor popover in the macOS menu bar" },
  { name: "dashboard", caption: "Visor's main window with every supervisord process" },
  { name: "doctor", caption: "Doctor checking the supervisord connection" },
];

/** Writes one JSON-LD block. `<` is escaped so the JSON can't close the script tag. */
export function JsonLd({ data }: { data: Thing }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

/** The home page: the site itself and the app it is about. */
export function homeJsonLd(): Thing {
  const d = site.downloads;
  const downloads = [d.macDmg, d.linuxAppImage, d.linuxDeb, d.linuxRpm].filter(
    (u): u is string => u !== null,
  );
  return {
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: abs("/"),
        name: "Visor",
        alternateName: "getvisor.dev",
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": MAKER_ID },
      },
      maker,
      {
        "@type": "SoftwareApplication",
        "@id": APP_ID,
        name: "Visor",
        description: SITE_DESCRIPTION,
        url: abs("/"),
        image: abs(OG_IMAGE.url),
        screenshot: SCREENSHOTS.map(({ name, caption }) => ({
          "@type": "ImageObject",
          url: abs(shotSrc(name, "light")),
          caption,
        })),
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: "Process manager GUI for supervisord",
        operatingSystem: ["macOS 13 or later", "Ubuntu 24.04 or later", "Fedora 40 or later"],
        softwareRequirements: "supervisord 4.x on the computer or Linux servers it manages",
        softwareHelp: { "@type": "CreativeWork", url: abs("/docs/") },
        isAccessibleForFree: true,
        license: LICENSE,
        sameAs: [site.links.source],
        author: { "@id": MAKER_ID },
        publisher: { "@id": MAKER_ID },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: [
          "Start, stop and restart supervisord processes from the menu bar",
          "Live process logs and state history",
          "Program configs explained in plain English",
          "Config checks, a diff and a backup before every save",
          "Doctor: a first-run checklist for the supervisord connection",
          "Notifications and issues for crash loops",
          "supervisord on Linux servers over SSH, with nothing installed on the server",
          "Use it with remote servers only, with no supervisord on your own computer",
          "CPU and memory per process, with the last hour charted",
          "Activity: who changed what, inside or outside Visor",
          "An MCP server for Claude Code, Codex and Cursor, with access per machine",
        ],
        ...(site.version ? { softwareVersion: site.version.replace(/^v/, "") } : {}),
        ...(site.released ? { datePublished: site.released } : {}),
        ...(downloads.length > 0 ? { downloadUrl: downloads } : {}),
        ...(site.links.changelog ? { releaseNotes: site.links.changelog } : {}),
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": SOURCE_ID,
        name: "Visor source code",
        codeRepository: site.links.source,
        programmingLanguage: ["Go", "TypeScript", "Vue"],
        license: LICENSE,
        author: { "@id": MAKER_ID },
        targetProduct: { "@id": APP_ID },
      },
    ],
  };
}

type Crumb = { name: string; path: string };

function breadcrumbs(items: Crumb[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

/** The docs home: its place in the site. */
export function docsHomeJsonLd(): Thing {
  return breadcrumbs([
    { name: "Visor", path: "/" },
    { name: "Docs", path: "/docs/" },
  ]);
}

/** What the guides are about: supervisord itself, not Visor. */
const SUPERVISORD: Thing = {
  "@type": "Thing",
  name: "Supervisor (supervisord)",
  url: "https://supervisord.org/",
  sameAs: ["https://github.com/Supervisor/supervisor", "https://pypi.org/project/supervisor/"],
};

/** The guides home: a list of the guides, and its place in the site. */
export function guidesHomeJsonLd(description: string): Thing {
  return {
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "supervisord guides",
        description,
        url: abs("/guides/"),
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: SUPERVISORD,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: guidePages.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: abs(p.href),
            name: p.title,
          })),
        },
      },
      breadcrumbs([
        { name: "Visor", path: "/" },
        { name: "Guides", path: "/guides/" },
      ]),
    ],
  };
}

/** One docs page or guide: a technical article, and its breadcrumb trail. */
export function docJsonLd(page: DocEntry): Thing {
  const guide = page.href.startsWith("/guides/");
  const modified = lastModified(pageSources.doc(page.slug));
  const published = firstPublished(pageSources.doc(page.slug));
  return {
    "@graph": [
      {
        "@type": "TechArticle",
        headline: page.title,
        description: page.description,
        url: abs(page.href),
        inLanguage: "en",
        articleSection: page.group,
        isPartOf: { "@id": WEBSITE_ID },
        // A guide is about supervisord; Visor only comes up in its last section.
        ...(guide ? { about: SUPERVISORD, mentions: { "@id": APP_ID } } : { about: { "@id": APP_ID } }),
        author: maker,
        publisher: maker,
        mainEntityOfPage: abs(page.href),
        image: abs(ogImageFor(page.href)),
        license: "https://creativecommons.org/licenses/by/4.0/",
        copyrightHolder: { "@id": MAKER_ID },
        ...(page.keywords ? { keywords: page.keywords.join(", ") } : {}),
        ...(published ? { datePublished: published.toISOString() } : {}),
        ...(modified ? { dateModified: modified.toISOString() } : {}),
      },
      breadcrumbs([
        { name: "Visor", path: "/" },
        guide ? { name: "Guides", path: "/guides/" } : { name: "Docs", path: "/docs/" },
        { name: page.title, path: page.href },
      ]),
    ],
  };
}
