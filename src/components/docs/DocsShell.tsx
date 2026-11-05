import Link from "next/link";
import type { Heading } from "@/docs/content";
import { docGroups, docHref, docPages, neighbours } from "@/docs/nav";
import { Rail } from "./Rail";
import styles from "./DocsShell.module.css";

type Props = {
  /** The current page, marked in the sidebar; none on the docs home. */
  slug?: string;
  /** The small line above the h1: the page's group. */
  crumb: string;
  title: string;
  /** The page's h2s for the "On this page" rail; leave out for no rail. */
  toc?: Heading[];
  children: React.ReactNode;
};

function Sidebar({ current }: { current?: string }) {
  return (
    <nav aria-label="Docs pages" className={styles.side}>
      {docGroups.map((g, gi) => (
        <div key={g.title} className={styles.group}>
          <p id={`docs-group-${gi}`} className={styles.groupTitle}>
            {g.title}
          </p>
          <ul aria-labelledby={`docs-group-${gi}`}>
            {g.pages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={docHref(p.slug)}
                  aria-current={p.slug === current ? "page" : undefined}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function PrevNext({ slug }: { slug?: string }) {
  // The docs home leads on to the first page.
  const { prev, next } = slug ? neighbours(slug) : { prev: undefined, next: docPages[0] };
  if (!prev && !next) return null;
  return (
    <nav aria-label="Previous and next" className={styles.prevNext}>
      {prev ? (
        <Link href={prev.href} className={styles.pn} rel="prev">
          <span className={styles.pnLabel}>Previous</span>
          <span className={styles.pnTitle}>
            <span aria-hidden="true">← </span>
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
            <span aria-hidden="true"> →</span>
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

/** The docs page frame: sidebar, content column with Previous / Next, and the rail. */
export function DocsShell({ slug, crumb, title, toc, children }: Props) {
  return (
    <div className={styles.shell}>
      <Sidebar current={slug} />
      <main id="main" className={styles.main}>
        <p className={styles.crumb}>{crumb}</p>
        <h1 className={`disp ${styles.title}`}>{title}</h1>
        <div className={styles.prose}>{children}</div>
        <PrevNext slug={slug} />
      </main>
      {toc && toc.length > 0 ? <Rail headings={toc} /> : null}
    </div>
  );
}
