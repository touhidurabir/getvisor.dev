import type { Metadata } from "next";

/** The hero line, shared by the home page title and the Open Graph image. */
export const HERO_LINE = "supervisord, right in your menu bar.";

export const SITE_DESCRIPTION =
  "Visor is a free menu-bar app for macOS and Linux that watches your supervisord processes, follows their logs and explains their configs in plain English.";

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
};

/**
 * The canonical link and the Open Graph and Twitter cards for one page. A
 * page's openGraph replaces the layout's whole openGraph object, so every
 * page sets all of it here, the image included.
 */
export function shareMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    alternates: { canonical: path },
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
