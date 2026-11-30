import Link from "next/link";
import type { Heading } from "@/docs/content";
import { type DocEntry, docPages, guidePages, neighbours } from "@/docs/nav";
import { site } from "@/site.config";
import { Rail } from "./Rail";
import styles from "./DocsShell.module.css";

type Props = {
  /** The current page, marked in the sidebar; none on the docs home. */
  slug?: string;
  /** The small line above the h1: the page's group. */
  crumb: string;
  /** Makes the crumb a link, to the section's home. */
  crumbHref?: string;
  title: string;
  /** A guide's header, in place of the crumb and h1: it draws its own h1, author and dates. */
  header?: React.ReactNode;
  /** The page's h2s for the "On this page" rail; leave out for no rail. */
  toc?: Heading[];
  /** A guide or the guides home: the sidebar and Previous / Next list the guides. */
  guides?: boolean;
  children: React.ReactNode;
};

/** The sidebar's groups, in reading order. */
function groupsOf(pages: DocEntry[]): { title: string; pages: DocEntry[] }[] {
  const titles = [...new Set(pages.map((p) => p.group))];
  return titles.map((title) => ({ title, pages: pages.filter((p) => p.group === title) }));
}

function Sidebar({ current, pages, label }: { current?: string; pages: DocEntry[]; label: string }) {
  return (
    <nav aria-label={label} className={styles.side}>
      {groupsOf(pages).map((g) => (
        // A group's heading opens and closes its pages; works without JavaScript.
        <details key={g.title} className={styles.group} open>
          <summary className={styles.groupTitle}>
            {g.title}
            <svg className={styles.chev} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <ul>
            {g.pages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={p.href}
                  aria-current={p.slug === current ? "page" : undefined}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  );
}

function PrevNext({ slug, pages }: { slug?: string; pages: DocEntry[] }) {
  // The docs home leads on to the first page.
  const { prev, next } = slug ? neighbours(slug, pages) : { prev: undefined, next: pages[0] };
  if (!prev && !next) return null;
  return (
    <nav aria-label="Previous and next" className={styles.prevNext}>
      {prev ? (
        <Link href={prev.href} className={styles.pn} rel="prev">
          <span className={styles.pnLabel}>Previous</span>
          <span className={styles.pnTitle}>
            {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} className={`${styles.pn} ${styles.pnNext}`} rel="next">
          <span className={styles.pnLabel}>Next</span>
          <span className={styles.pnTitle}>
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

/** The docs page frame: sidebar, content column with Previous / Next, and the rail. */
export function DocsShell({ slug, crumb, crumbHref, title, header, toc, guides, children }: Props) {
  const pages = guides ? guidePages : docPages;
  return (
    <div className={styles.shell}>
      <Sidebar current={slug} pages={pages} label={guides ? "Guides" : "Docs pages"} />
      <main id="main" className={styles.main}>
        {header ?? (
          <>
            <p className={styles.crumb}>{crumbHref ? <Link href={crumbHref}>{crumb}</Link> : crumb}</p>
            <h1 className={`disp ${styles.title}`}>{title}</h1>
          </>
        )}
        <div className={styles.prose}>{children}</div>
        {slug ? (
          <div className={styles.edit}>
            <p>
              <a href={`${site.links.siteSource}/edit/main/src/docs/content/${slug}.mdx`}>
                Edit this page on GitHub
              </a>
            </p>
            <p>
              The text is under{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" rel="license">
                CC BY 4.0
              </a>
              : reuse it with credit to {site.maker.name} and a link to this page. The code
              examples are free to copy.
            </p>
          </div>
        ) : null}
        <PrevNext slug={slug} pages={pages} />
      </main>
      {toc && toc.length > 0 ? <Rail headings={toc} /> : null}
    </div>
  );
}
