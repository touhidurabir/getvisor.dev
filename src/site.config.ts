/**
 * Links and facts that are not live yet.
 *
 * The downloads stay null while the source repository is private: release
 * files there only open for collaborators. Set them when it goes public, and
 * the site picks them up:
 *  - a null download renders as a disabled-looking "Coming soon";
 *  - a null footer link renders as plain text instead of a link;
 *  - the version chip reads "beta" until `version` is set.
 */

export type Downloads = {
  /** Universal (Apple Silicon and Intel) .dmg. */
  macDmg: string | null;
  /** x86_64 AppImage. */
  linuxAppImage: string | null;
  /** x86_64 .deb for Ubuntu 24.04+. */
  linuxDeb: string | null;
  /** x86_64 .rpm for Fedora 40+. */
  linuxRpm: string | null;
};

export type SiteConfig = {
  /** The live origin, for canonical links, Open Graph, the sitemap and robots.txt. */
  url: string;
  /** Who makes Visor: the footer credit, the author meta tag and the structured data. */
  maker: { name: string; url: string };
  /** Shown in the nav chip, for example "v0.1.0-beta.1". */
  version: string | null;
  downloads: Downloads;
  links: {
    /** The GitHub repository, linked from the header. */
    source: string;
    changelog: string | null;
    reportProblem: string | null;
    security: string | null;
    contributing: string | null;
  };
};

export const site: SiteConfig = {
  url: "https://getvisor.dev",
  maker: { name: "Touhidur Rahman", url: "https://github.com/touhidurabir" },
  version: "v0.1.0-beta.2",
  downloads: {
    macDmg: null,
    linuxAppImage: null,
    linuxDeb: null,
    linuxRpm: null,
  },
  links: {
    source: "https://github.com/touhidurabir/visor",
    changelog: "https://github.com/touhidurabir/visor/blob/main/CHANGELOG.md",
    reportProblem: "https://github.com/touhidurabir/visor/issues/new/choose",
    security: "https://github.com/touhidurabir/visor/blob/main/SECURITY.md",
    contributing: "https://github.com/touhidurabir/visor/blob/main/CONTRIBUTING.md",
  },
};

