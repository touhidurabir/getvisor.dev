/**
 * The docs navigation: groups, page order and titles. The sidebar, the docs
 * home, Previous / Next, the search index and the static routes all come from
 * this one list. Each page's content is `src/docs/content/<slug>.mdx`.
 */

export type DocPage = {
  /** The URL segment and the name of the .mdx file. */
  slug: string;
  /** The sidebar label and the h1. */
  title: string;
  /**
   * The <title> and share-card title, when it should say more than the h1:
   * the words people search for. " · Visor docs" is added after it.
   */
  metaTitle?: string;
  /** The meta description. */
  description: string;
  /** One short line for the docs home's cards. */
  summary: string;
  /** Guides only: who it's for, on the guides home's cards. */
  audience?: string;
  /** Guides only: the topics, shown in the guide's header and listed as its keywords. */
  keywords?: string[];
  /**
   * Guides only: a few lines of config or terminal for the guide's cover and
   * share card, at most 33 characters each so they fit the card's panel.
   */
  cover?: string[];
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
        metaTitle: "Install supervisord and Visor on macOS (Homebrew)",
        description:
          "Install supervisord with Homebrew and run it as your user, then install Visor on macOS 13 or later, open it past Gatekeeper and check the download.",
        summary: "Download Visor, open it the first time and set up supervisord.",
      },
      {
        slug: "install-linux",
        title: "Install on Linux",
        metaTitle: "Install Visor on Linux: AppImage, .deb and .rpm",
        description:
          "Install Visor on Ubuntu 24.04+ or Fedora 40+ from an AppImage, .deb or .rpm, show its tray icon on GNOME, and let it reach a supervisord that runs as root.",
        summary: "AppImage, .deb or .rpm on Ubuntu and Fedora, the GNOME tray icon and a root supervisord.",
      },
      {
        slug: "doctor",
        title: "First run and Doctor",
        metaTitle: "Doctor: check your supervisord setup",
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
        metaTitle: "supervisord in the Mac menu bar and Linux tray",
        description:
          "What Visor’s menu-bar icon and its badges mean, what the popover shows about your supervisord processes, and what’s in the right-click menu.",
        summary: "What the icon’s badges mean, the popover and the right-click menu.",
      },
      {
        slug: "processes",
        title: "Processes and logs",
        metaTitle: "Start, stop and tail supervisord processes",
        description:
          "Start, stop and restart supervisord processes, see their CPU and memory, follow their stdout and stderr live, and see each program’s history of state changes.",
        summary: "The dashboard, CPU and memory, the ⋯ menus, a config’s page, live logs and state history.",
      },
      {
        slug: "remote-servers",
        title: "Remote servers",
        metaTitle: "Manage supervisord on remote servers over SSH",
        description:
          "Manage supervisord on your Linux servers over SSH, each in a tab, with nothing installed there: adding a server, the report, host keys, sudo and configs.",
        summary: "supervisord on your Linux servers over SSH, each in its own tab.",
      },
      {
        slug: "configs",
        title: "Program configs",
        metaTitle: "supervisord configs and Laravel worker templates",
        description:
          "Add and edit supervisord program configs from Laravel queue worker, Horizon or scheduler templates. Visor explains each line, checks it, diffs and backs it up.",
        summary: "Add and edit configs, read them in plain English, and save with a diff and a backup.",
      },
      {
        slug: "issues",
        title: "Issues and notifications",
        metaTitle: "supervisord crash loops, FATAL and notifications",
        description:
          "Visor opens an issue when a supervisord process can’t start (FATAL), exits unexpectedly or keeps restarting, and notifies you about the configs you watch.",
        summary: "When Visor opens an issue, watching a config, notifications and crash loops.",
      },
      {
        slug: "activity",
        title: "Activity",
        metaTitle: "Activity: who changed supervisord",
        description:
          "Activity records every start, stop, restart, config change and supervisord restart, marked By Visor or Outside Visor, and notifies you of outside changes.",
        summary: "Every change to supervisord, and whether Visor or someone else made it.",
      },
      {
        slug: "mcp",
        title: "AI tools (MCP)",
        metaTitle: "supervisord MCP server for Claude Code and Codex",
        description:
          "Visor’s MCP server lets Claude Code, Codex, Cursor and other AI tools read and manage supervisord, with access per machine and Visor asking before changes.",
        summary: "Let Claude Code, Codex and Cursor read and manage supervisord, with your say-so.",
      },
    ],
  },
  {
    title: "Reference",
    pages: [
      {
        slug: "settings",
        title: "Settings",
        metaTitle: "Visor settings and their defaults",
        description:
          "Every Visor setting and its default: launch at login, the supervisord connection, notifications, how often Visor checks and how long it keeps history.",
        summary: "Every setting and its default.",
      },
      {
        slug: "shortcuts",
        title: "Keyboard shortcuts",
        metaTitle: "Visor keyboard shortcuts",
        description:
          "Visor’s keyboard shortcuts on the Mac for the dashboard, the ⋯ menus, the tabs and log search, and the Ctrl versions on Linux.",
        summary: "The keys on the Mac, and the Ctrl versions on Linux.",
      },
      {
        slug: "troubleshooting",
        title: "Troubleshooting",
        metaTitle: "Fix supervisorctl errors: no such file, spawn error",
        description:
          "Fix supervisorctl errors: no such file, refused connection, Permission denied, Server requires authentication, spawn error and FATAL Exited too quickly.",
        summary: "supervisorctl errors: no such file, Permission denied, a password, spawn error and FATAL.",
      },
      {
        slug: "faq",
        title: "FAQ",
        metaTitle: "Visor FAQ: price, licence, sudo and your data",
        description:
          "Is Visor free? Does it replace supervisorctl, edit supervisord.conf or run sudo? Short answers on price, the AGPL licence, platforms, your data and permissions.",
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
export function neighbours(
  slug: string,
  pages: DocEntry[] = docPages,
): { prev?: DocEntry; next?: DocEntry } {
  const i = pages.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return { prev: pages[i - 1], next: pages[i + 1] };
}

/**
 * The guides at /guides/: supervisord how-tos for problems people search for,
 * with the plain fix first and Visor after. They sit apart from the docs,
 * which are about the app, but their .mdx files live in the same folder.
 */
export const guides: DocPage[] = [
  {
    slug: "supervisord-config-options",
    title: "Every supervisord option, explained",
    metaTitle: "Supervisor config options explained, with Laravel",
    description:
      "Every supervisord program option: what numprocs, startsecs, autorestart, stopwaitsecs and the log settings do, their defaults, with Laravel queue examples.",
    summary: "Each program setting, its default, and what changes when you change it.",
    audience: "Anyone writing a supervisord program file, Laravel developers first.",
    keywords: ["supervisord", "Laravel", "queue workers", "config"],
    cover: [
      "[program:acme-queue]",
      "command=php artisan queue:work",
      "numprocs=8",
      "autorestart=true",
      "stopwaitsecs=3600",
      "redirect_stderr=true",
    ],
  },
  {
    slug: "laravel-horizon-mac",
    title: "Laravel Horizon on a Mac",
    metaTitle: "Laravel Horizon and queues with Supervisor on a Mac",
    description:
      "Keep Laravel Horizon, queue:work and the scheduler running on macOS with Homebrew’s Supervisor: the configs, the PHP path fix, restarts after code changes.",
    summary: "Horizon, queue workers and the scheduler under Homebrew’s supervisord.",
    audience: "Laravel developers running queues on their own Mac.",
    keywords: ["Laravel", "Horizon", "macOS", "Homebrew"],
    cover: [
      "[program:acme-horizon]",
      "command=php artisan horizon",
      "directory=~/Sites/acme",
      "autorestart=true",
      "stopwaitsecs=3600",
    ],
  },
  {
    slug: "supervisor-sock-no-such-file",
    title: "supervisor.sock: no such file",
    metaTitle: "Fix unix:///tmp/supervisor.sock no such file",
    description:
      "Why supervisorctl prints unix:///tmp/supervisor.sock no such file or refused connection, and the fix: start supervisord, match the config, move the socket.",
    summary: "supervisorctl can’t reach supervisord: no such file and refused connection.",
    audience: "Anyone whose supervisorctl can’t reach supervisord.",
    keywords: ["supervisorctl", "socket", "troubleshooting"],
    cover: [
      "$ supervisorctl status",
      "unix:///tmp/supervisor.sock",
      "no such file",
      "$ brew services start supervisor",
    ],
  },
  {
    slug: "exited-too-quickly",
    title: "FATAL Exited too quickly",
    metaTitle: "Supervisor FATAL Exited too quickly: how to fix",
    description:
      "What supervisord’s FATAL Exited too quickly and spawn error mean, how startsecs and startretries work, and how to find and fix why your program exits.",
    summary: "Why a program goes BACKOFF, then FATAL, and how to find the cause.",
    audience: "Anyone with a program that supervisord won’t keep running.",
    keywords: ["supervisord", "FATAL", "troubleshooting"],
    cover: [
      "$ supervisorctl status",
      "myapp  FATAL  Exited too quickly",
      "$ supervisorctl tail myapp stderr",
    ],
  },
  {
    slug: "celery",
    title: "Celery under supervisord",
    metaTitle: "Run Celery worker and beat with Supervisor",
    description:
      "Run a Celery worker and beat under supervisord: the virtualenv path, environment, stopping without losing tasks, a single beat, and a group to restart both.",
    summary: "A Celery worker and beat, with clean stops and a single beat.",
    audience: "Python developers running Celery on a server.",
    keywords: ["Python", "Celery", "Django"],
    cover: [
      "[program:acme-celery-worker]",
      "command=celery -A acme worker",
      "stopwaitsecs=600",
      "[program:acme-celery-beat]",
      "command=celery -A acme beat",
    ],
  },
];

export function guideHref(slug: string): string {
  return `/guides/${slug}/`;
}

export const guidePages: DocEntry[] = guides.map((p) => ({
  ...p,
  group: "Guides",
  href: guideHref(p.slug),
}));

export function findGuide(slug: string): DocEntry | undefined {
  return guidePages.find((p) => p.slug === slug);
}

/** Routes the rest of the site links to. */
export const docs = {
  home: "/docs/",
  installMac: docHref("install-macos"),
  installLinux: docHref("install-linux"),
  doctor: docHref("doctor"),
  faq: docHref("faq"),
  guides: "/guides/",
} as const;
