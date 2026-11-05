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
  /** The meta description and the docs-home blurb. */
  description: string;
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
      },
      {
        slug: "doctor",
        title: "First run and Doctor",
        description:
          "Doctor is the checklist Visor shows on first run and whenever it can’t connect: what each check looks at and how to fix what it finds.",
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
  doctor: docHref("doctor"),
} as const;
