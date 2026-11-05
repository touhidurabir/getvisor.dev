import Link from "next/link";
import { docs } from "@/site.config";
import { PulseMark } from "../PulseMark";
import styles from "./ClosingCta.module.css";

/** The closing card. It stays dark in both themes, as in the design. */
export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className={styles.wrap}>
      <div className={`card ${styles.card}`}>
        <PulseMark size={72} />
        <h2 id="cta-title" className={`disp ${styles.title}`}>
          Keep an eye on supervisord.
        </h2>
        <p className={styles.text}>Free, a click away in your menu bar, and open source soon.</p>
        <div className={styles.actions}>
          <a className={`btn ${styles.primary}`} href="#download">
            Download Visor
          </a>
          <Link className={`btn ${styles.secondary}`} href={docs.home} prefetch={false}>
            Read the docs
          </Link>
        </div>
      </div>
    </section>
  );
}
