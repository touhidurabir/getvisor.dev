/**
 * The docs navigation: groups, page order and titles. The sidebar, the docs
 * home, Previous / Next, the search index and the static routes all come from
 * this one list. Each page's content is `src/docs/content/<slug>.mdx`.
 */

export type DocPage = {
  /** The URL segment and the name of the .mdx file. */
  slug: string;
  /** The sidebar label, the h1 and the page title. */
  title: string;
  /** The meta description. */
  description: string;
  /** One short line for the docs home's cards. */
  summary: string;
};

export type DocGroup = {
  title: string;
  pages: DocPage[];
};

export const docGroups: DocGroup[] = [
  {
    title: "Get started",
    pages: [
      {
        slug: "install-macos",
        title: "Install on macOS",
        description:
          "Install Visor on macOS 13 or later, open the unsigned beta the first time, check the download and set up supervisord.",
        summary: "Download Visor, open the unsigned beta the first time and set up supervisord.",
      },
      {
        slug: "install-linux",
        title: "Install on Linux",
        description:
          "Install Visor on Ubuntu 24.04+ or Fedora 40+ from an AppImage, .deb or .rpm, show its tray icon on GNOME, and let it reach a supervisord that runs as root.",
        summary: "AppImage, .deb or .rpm on Ubuntu and Fedora, the GNOME tray icon and a root supervisord.",
      },
      {
        slug: "doctor",
        title: "First run and Doctor",
        description:
          "Doctor is the checklist Visor shows on first run and whenever it can’t connect: what each check looks at and how to fix what it finds.",
        summary: "The first-run checklist: what each check looks at and how to fix what it finds.",
      },
    ],
  },
  {
    title: "Use Visor",
    pages: [
      {
        slug: "menu-bar",
        title: "The menu bar",
        description:
          "What Visor’s menu-bar icon means, what the popover shows, and what’s in the right-click menu.",
        summary: "What the icon’s badges mean, the popover and the right-click menu.",
      },
      {
        slug: "processes",
        title: "Processes and logs",
        description:
          "The dashboard, the ⋯ menus, a config’s page, live logs and the history of state changes.",
        summary: "The dashboard, the ⋯ menus, a config’s page, live logs and state history.",
      },
      {
        slug: "configs",
        title: "Program configs",
        description:
          "Add, edit and remove program configs: the plain-English explanation, the checks before saving, the diff, backups and how applying works.",
        summary: "Add and edit configs, read them in plain English, and save with a diff and a backup.",
      },
      {
        slug: "issues",
        title: "Issues and notifications",
        description:
          "When Visor opens an issue, the Issues page, watching a config, notifications and crash loops.",
        summary: "When Visor opens an issue, watching a config, notifications and crash loops.",
      },
    ],
  },
  {
    title: "Reference",
    pages: [
      {
        slug: "settings",
        title: "Settings",
        description:
          "Every setting in Visor: General, Connection, Notifications, and Checking and history, with the defaults.",
        summary: "Every setting and its default.",
      },
      {
        slug: "shortcuts",
        title: "Keyboard shortcuts",
        description: "Visor’s keyboard shortcuts on the Mac, and the Ctrl versions on Linux.",
        summary: "The keys on the Mac, and the Ctrl versions on Linux.",
      },
      {
        slug: "troubleshooting",
        title: "Troubleshooting",
        description:
          "What to do when supervisord isn’t running, the socket says permission denied, it wants a password, the config isn’t found or macOS won’t open Visor.",
        summary: "supervisord not running, permission denied, passwords, a missing config.",
      },
      {
        slug: "faq",
        title: "FAQ",
        description:
          "Short answers about Visor: price, open source, platforms, your configs and processes, setup and permissions.",
        summary: "Price, open source, platforms and what Visor touches.",
      },
    ],
  },
];

export type DocEntry = DocPage & { group: string; href: string };

export function docHref(slug: string): string {
  return `/docs/${slug}/`;
}

/** Every page in reading order, with its group and URL. */
export const docPages: DocEntry[] = docGroups.flatMap((g) =>
  g.pages.map((p) => ({ ...p, group: g.title, href: docHref(p.slug) })),
);

export function findDoc(slug: string): DocEntry | undefined {
  return docPages.find((p) => p.slug === slug);
}

/** The pages before and after this one, in reading order. */
export function neighbours(slug: string): { prev?: DocEntry; next?: DocEntry } {
  const i = docPages.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return { prev: docPages[i - 1], next: docPages[i + 1] };
}

/** Routes the rest of the site links to. */
export const docs = {
  home: "/docs/",
  installMac: docHref("install-macos"),
  installLinux: docHref("install-linux"),
  doctor: docHref("doctor"),
  faq: docHref("faq"),
} as const;
