import Link from "next/link";
import { docs } from "@/docs/nav";
import { site } from "@/site.config";
import styles from "./Footer.module.css";

/** A link from site.config that may not exist yet: plain text until it does. */
function MaybeLink({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (href === null) return <span className={styles.muted}>{children}</span>;
  return <a href={href}>{children}</a>;
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <span className={`disp ${styles.name}`}>Visor</span>
          <span className={styles.muted}>
            A menu-bar app for supervisord. Free, and open source soon.
          </span>
          <span className={styles.muted}>
            Made by{" "}
            <a href={site.maker.url} className={styles.maker} rel="author">
              {site.maker.name}
            </a>
          </span>
        </div>
        <nav aria-label="Product" className={styles.col}>
          <span className={styles.eyebrow}>Product</span>
          <Link href="/#features">Features</Link>
          <Link href="/#download">Download</Link>
          <MaybeLink href={site.links.changelog}>Changelog</MaybeLink>
        </nav>
        <nav aria-label="Docs" className={styles.col}>
          <span className={styles.eyebrow}>Docs</span>
          <Link href={docs.installMac}>Install</Link>
          <Link href={docs.doctor}>Doctor</Link>
          <Link href={docs.faq}>FAQ</Link>
        </nav>
        <nav aria-label="Project" className={styles.col}>
          <span className={styles.eyebrow}>Project</span>
          <span className={styles.muted}>Source code: soon</span>
          <MaybeLink href={site.links.reportProblem}>Report a problem</MaybeLink>
          <MaybeLink href={site.links.security}>Security</MaybeLink>
        </nav>
      </div>
    </footer>
  );
}
