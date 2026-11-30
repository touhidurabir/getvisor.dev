import Link from "next/link";
import type { Metadata } from "next";
import { DocsShell } from "@/components/docs/DocsShell";
import { docs, guidePages } from "@/docs/nav";
import { JsonLd, guidesHomeJsonLd } from "@/lib/jsonld";
import { shareMetadata } from "@/lib/metadata";
import styles from "../docs/home.module.css";

const description =
  "supervisord guides: every config option explained, Laravel Horizon on a Mac, Celery, supervisor.sock no such file and FATAL Exited too quickly.";

const title = "Supervisor (supervisord) guides: setups and error fixes";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...shareMetadata({
    title,
    description,
    path: "/guides/",
    image: { url: "/guides/og.png", alt: "supervisord guides from Visor" },
  }),
};

/* An open book, stroked like the docs home's icons. */
function BookIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

export default function GuidesHome() {
  return (
    <DocsShell crumb="Guides" title="supervisord guides" guides>
      <JsonLd data={guidesHomeJsonLd(description)} />
      <p>
        How to run common programs under supervisord (Supervisor), and how to fix the errors people
        search for most. Each guide works with plain config files and supervisorctl, so you can
        follow it without Visor. Its last section shows the same job in Visor.
      </p>

      <h2 id="why-these-guides">Why these guides</h2>
      <p>
        The <Link href={docs.home}>docs</Link> explain Visor. These pages explain supervisord itself,
        and the parts of it that catch people out: a socket that isn’t there, a program that won’t
        stay up, a <code>PATH</code> with no PHP on it. Each one starts from what you see on your
        screen and ends with a setup that works. The error messages, settings and paths in them were
        checked against supervisord 4.2.5 and the Homebrew and Linux packages.
      </p>

      <h2 id="who-theyre-for">Who they’re for</h2>
      <p>
        Developers who run queue workers and other long-running programs under supervisord, such as
        Laravel queues and Horizon or Celery, on a Mac or on a Linux server. New to supervisord?
        Start with the guide for your framework. Something broken? Start with the error.
      </p>

      <section className={styles.group} aria-labelledby="the-guides">
        <h2 id="the-guides" className={styles.groupTitle}>
          The guides
        </h2>
        <p className={styles.intro}>Pick the one for your framework or the error you see.</p>
        <ul className={`${styles.list} ${styles.refGrid}`}>
          {guidePages.map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className={`${styles.card} ${styles.step}`}>
                <span className={styles.iconTile}>
                  <BookIcon />
                </span>
                <span className={styles.cardTitle}>{p.title}</span>
                <span className={styles.summary}>{p.summary}</span>
                {p.audience ? <span className={styles.summary}>For: {p.audience}</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </DocsShell>
  );
}
