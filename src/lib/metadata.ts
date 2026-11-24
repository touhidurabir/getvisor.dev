import type { Metadata } from "next";

/** The hero line, shared by the home page title and the Open Graph image. */
export const HERO_LINE = "supervisord, right in your menu bar.";

/** The home page's title, also the default for any page without its own. */
export const SITE_TITLE = "Visor: a free supervisord GUI for macOS and Linux";

export const SITE_DESCRIPTION =
  "Visor is a free supervisord GUI for the macOS and Linux menu bar and your servers. It watches processes, follows logs and explains configs in plain English.";

/** The share card, drawn at build time by src/app/og.png/route.tsx. */
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Visor: supervisord, right in your menu bar.",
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
};

/**
 * The canonical link and the Open Graph and Twitter cards for one page. A
 * page's openGraph replaces the layout's whole openGraph object, so every
 * page sets all of it here, the image included.
 */
export function shareMetadata({ title, description, path, markdown }: PageMeta): Metadata {
  return {
    alternates: {
      canonical: path,
      ...(markdown ? { types: { "text/markdown": markdown } } : {}),
    },
    openGraph: {
      type: "website",
      siteName: "Visor",
      locale: "en_US",
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
