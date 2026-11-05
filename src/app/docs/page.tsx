import Link from "next/link";
import type { Metadata } from "next";
import { DocsShell } from "@/components/docs/DocsShell";
import { docGroups, docHref } from "@/docs/nav";
import { slugify } from "@/docs/slug";
import { shareMetadata } from "@/lib/metadata";
import styles from "./home.module.css";

const description =
  "How to install Visor on macOS and Linux, get through first run with Doctor, and use the menu bar, processes, configs, issues and settings.";

export const metadata: Metadata = {
  title: { absolute: "Visor docs" },
  description,
  ...shareMetadata({ title: "Visor docs", description, path: "/docs/" }),
};

export default function DocsHome() {
  return (
    <DocsShell crumb="Docs" title="Visor docs">
      <p>
        How to install Visor, get it talking to supervisord, and use it day to day. New here? Start
        with the install page for your system.
      </p>
      <div className={styles.groups}>
        {docGroups.map((g) => (
          <section key={g.title} className={styles.group} aria-labelledby={slugify(g.title)}>
            <h2 id={slugify(g.title)} className={styles.groupTitle}>
              {g.title}
            </h2>
            <ul className={styles.list}>
              {g.pages.map((p) => (
                <li key={p.slug}>
                  <Link href={docHref(p.slug)} className={styles.link}>
                    {p.title}
                  </Link>
                  <span className={styles.desc}>{p.description}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </DocsShell>
  );
}
