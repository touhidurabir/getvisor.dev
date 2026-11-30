import type { Metadata } from "next";

/** The hero line, shared by the home page title and the Open Graph image. */
export const HERO_LINE = "supervisord, right in your menu bar.";

/** The home page's title, also the default for any page without its own. */
export const SITE_TITLE = "Visor: free, open-source supervisord GUI for Mac and Linux";

export const SITE_DESCRIPTION =
  "A free, open-source GUI for Supervisor (supervisord) in the Mac menu bar and Linux tray. Watch queue workers, follow logs and fix configs, locally and over SSH.";

/** The share card, drawn at build time by src/app/og.png/route.tsx. */
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Visor, a supervisord GUI for macOS and Linux, beside its menu-bar popover",
  type: "image/png",
} as const;

type PageMeta = {
  /** The full title as it should read in a shared link, e.g. "Settings · Visor docs". */
  title: string;
  description: string;
  /** The page's path, e.g. "/docs/settings/"; made absolute with metadataBase. */
  path: string;
  /** The page's Markdown copy, linked as rel="alternate" for AI tools. */
  markdown?: string;
  /** A docs page: shared as an article, with its own card and dates. */
  article?: {
    image: string;
    alt: string;
    published?: Date;
    modified?: Date;
    /** The author's own site, for article:author. */
    author?: string;
  };
  /** A page that isn't an article but has its own card. */
  image?: { url: string; alt: string };
};

/** A docs page's or guide's share card, drawn by the og.png route beside it. */
export function ogImageFor(href: string): string {
  return `${href}og.png`;
}

/**
 * The canonical link and the Open Graph and Twitter cards for one page. A
 * page's openGraph replaces the layout's whole openGraph object, so every
 * page sets all of it here, the image included.
 */
export function shareMetadata({ title, description, path, markdown, article, image }: PageMeta): Metadata {
  const images = article
    ? [{ ...OG_IMAGE, url: article.image, alt: article.alt }]
    : [image ? { ...OG_IMAGE, ...image } : OG_IMAGE];
  return {
    alternates: {
      canonical: path,
      ...(markdown ? { types: { "text/markdown": markdown } } : {}),
    },
    openGraph: {
      ...(article
        ? {
            type: "article",
            ...(article.published ? { publishedTime: article.published.toISOString() } : {}),
            ...(article.modified ? { modifiedTime: article.modified.toISOString() } : {}),
            ...(article.author ? { authors: [article.author] } : {}),
          }
        : { type: "website" }),
      siteName: "Visor",
      locale: "en_US",
      title,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
