import Link from "next/link";
import { docs } from "@/docs/nav";
import { site } from "@/site.config";
import { DocsSearch } from "./docs/DocsSearch";
import { PulseMark } from "./PulseMark";
import { ThemeSwitch } from "./ThemeSwitch";
import styles from "./Nav.module.css";

/**
 * The site header. At phone width the section links wrap onto a second row
 * instead of hiding behind a menu, so they work without JavaScript too. On
 * docs pages it also has the docs search field.
 */
export function Nav() {
  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <PulseMark size={28} />
          <span className="disp">Visor</span>
        </Link>
        <span className={`mono ${styles.chip}`}>{site.version ?? "beta"}</span>
        <DocsSearch />
        <span className={styles.spacer} />
        <div className={styles.links}>
          <Link href="/#features">Features</Link>
          <Link href={docs.home}>Docs</Link>
          <Link href={docs.guides}>Guides</Link>
          <Link href="/#faq">FAQ</Link>
          <a href={site.links.source} target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <ThemeSwitch />
        <Link className="btn btn-primary" href="/#download">
          Download
        </Link>
      </nav>
    </header>
  );
}
