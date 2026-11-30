import Link from "next/link";
import { docs } from "@/docs/nav";
import { site } from "@/site.config";
import { PulseMark } from "./PulseMark";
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
        <div className={styles.brand}>
          <PulseMark size={48} />
          <p className={styles.about}>
            <span className={`disp ${styles.name}`}>Visor</span>, a menu-bar app for supervisord. Made by{" "}
            <a href={site.maker.url} className={styles.maker} rel="author">
              {site.maker.name}
            </a>
            .
          </p>
          <p className={styles.muted}>For macOS and Linux, and your servers over SSH.</p>
          <p className={styles.muted}>Open source, under the GNU AGPL-3.0.</p>
        </div>
        <div className={styles.main}>
          <p className={`disp ${styles.statement}`}>
            Keep an eye on supervisord.
            <span className={styles.statementLine}>Free, and a click away in your menu bar.</span>
          </p>
          <div className={styles.cols}>
            <nav aria-label="Product" className={styles.col}>
              <span className={styles.label}>Product</span>
              <Link href="/#features">Features</Link>
              <Link href="/#download">Download</Link>
              <MaybeLink href={site.links.changelog}>Changelog</MaybeLink>
            </nav>
            <nav aria-label="Docs" className={styles.col}>
              <span className={styles.label}>Docs</span>
              <Link href={docs.installMac}>Install</Link>
              <Link href={docs.doctor}>Doctor</Link>
              <Link href={docs.faq}>FAQ</Link>
              <Link href={docs.guides}>Guides</Link>
            </nav>
            <nav aria-label="Project" className={styles.col}>
              <span className={styles.label}>Project</span>
              <MaybeLink href={site.links.reportProblem}>Report a problem</MaybeLink>
              <MaybeLink href={site.links.security}>Security</MaybeLink>
              <MaybeLink href={site.links.contributing}>Contribute</MaybeLink>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
