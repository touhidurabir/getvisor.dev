/**
 * The release, its downloads and the project links.
 *
 * Everything points at the Visor repository on GitHub. Until that repository
 * is public, these URLs return 404 for anyone but its collaborators; they
 * don't change when it goes public. The download URLs name the version, so
 * update them with `version` on each release. A null download renders as a
 * "Coming soon" placeholder, and a null footer link as plain text.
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
  /**
   * Who makes Visor: the footer credit, the guides' author line, the author
   * meta tag and the structured data. `url` is the maker's own site.
   */
  maker: {
    name: string;
    url: string;
    /** The short line under the name in a guide's header. */
    role: string;
    /** For the structured data. */
    jobTitle: string;
    /** A square photo in public/, shown at 48 px. */
    photo: string;
    /** The maker's profiles elsewhere, for the structured data's sameAs. */
    profiles: string[];
  };
  /** Shown in the nav chip and filled into file names in the docs, for example "v1.0.0". */
  version: string | null;
  /** The date `version` was released (YYYY-MM-DD), for the structured data. */
  released: string | null;
  downloads: Downloads;
  links: {
    /** The GitHub repository, linked from the header. */
    source: string;
    /** The release the downloads come from, with each file's checksum. */
    release: string;
    changelog: string | null;
    reportProblem: string | null;
    security: string | null;
    contributing: string | null;
    /** This website's own repository, for the "Edit this page on GitHub" links. */
    siteSource: string;
  };
};

const RELEASE = "https://github.com/touhidurabir/visor/releases/download/v1.0.0";

export const site: SiteConfig = {
  url: "https://getvisor.dev",
  maker: {
    name: "Touhidur Rahman",
    url: "https://touhidurabir.github.io/",
    role: "Creator of Visor",
    jobTitle: "Senior Full-Stack Engineer and Tech Lead",
    photo: "/images/touhidur-rahman.webp",
    profiles: [
      "https://github.com/touhidurabir",
      "https://www.linkedin.com/in/touhidur",
      "https://packagist.org/users/touhidurabir/",
    ],
  },
  version: "v1.0.0",
  released: "2026-11-27",
  downloads: {
    macDmg: `${RELEASE}/Visor-1.0.0-universal.dmg`,
    linuxAppImage: `${RELEASE}/Visor-1.0.0-x86_64.AppImage`,
    linuxDeb: `${RELEASE}/visor_1.0.0_amd64.deb`,
    linuxRpm: `${RELEASE}/visor-1.0.0-1.x86_64.rpm`,
  },
  links: {
    source: "https://github.com/touhidurabir/visor",
    release: "https://github.com/touhidurabir/visor/releases/tag/v1.0.0",
    changelog: "https://github.com/touhidurabir/visor/blob/main/CHANGELOG.md",
    reportProblem: "https://github.com/touhidurabir/visor/issues/new/choose",
    security: "https://github.com/touhidurabir/visor/security/policy",
    contributing: "https://github.com/touhidurabir/visor/blob/main/CONTRIBUTING.md",
    siteSource: "https://github.com/touhidurabir/getvisor.dev",
  },
};

