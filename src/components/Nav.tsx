import Link from "next/link";
import { docs, site } from "@/site.config";
import { PulseMark } from "./PulseMark";
import { ThemeSwitch } from "./ThemeSwitch";
import styles from "./Nav.module.css";

/**
 * The site header. At phone width the section links wrap onto a second row
 * instead of hiding behind a menu, so they work without JavaScript too.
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
        <span className={styles.spacer} />
        <div className={styles.links}>
          <Link href="/#features">Features</Link>
          <Link href={docs.home} prefetch={false}>Docs</Link>
          <Link href="/#faq">FAQ</Link>
        </div>
        <ThemeSwitch />
        <Link className="btn btn-primary" href="/#download">
          Download
        </Link>
      </nav>
    </header>
  );
}
