import { execFileSync } from "node:child_process";

/**
 * When a page last changed: the date of the last commit that touched its
 * sources. Used for <lastmod> in the sitemap and dateModified in the docs'
 * structured data. Runs only while the site is built.
 *
 * A shallow clone (CI's default) has no real history, and every file would
 * look as new as the last commit, so then this returns nothing and the date
 * is left out. A wrong date is worse than none.
 */

function git(args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}

let fullHistory: boolean | undefined;

function commitDate(paths: string[], first: boolean): Date | undefined {
  try {
    fullHistory ??= git(["rev-parse", "--is-shallow-repository"]) === "false";
    if (!fullHistory) return undefined;
    const iso = first
      ? git(["log", "--reverse", "--format=%cI", "--", ...paths]).split("\n")[0]
      : git(["log", "-1", "--format=%cI", "--", ...paths]);
    return iso ? new Date(iso) : undefined;
  } catch {
    // Not a git checkout (for example a source download): leave dates out.
    return undefined;
  }
}

export const lastModified = (paths: string[]) => commitDate(paths, false);

/** When a page was first published: the date of the first commit of its sources. */
export const firstPublished = (paths: string[]) => commitDate(paths, true);

/** The sources of each kind of page. */
export const pageSources = {
  home: ["src/app/page.tsx", "src/components/landing"],
  docsHome: ["src/app/docs/page.tsx", "src/docs/nav.ts"],
  guidesHome: ["src/app/guides/page.tsx", "src/docs/nav.ts"],
  doc: (slug: string) => [`src/docs/content/${slug}.mdx`],
};
