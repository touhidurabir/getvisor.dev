import Link from "next/link";
import { Screen } from "./Screen";
import styles from "./Landing.module.css";

export function Servers() {
  return (
    <section aria-labelledby="servers-title" className={`${styles.section} ${styles.sectionL}`}>
      <div className={`${styles.container} ${styles.split}`}>
        <div className={styles.splitText}>
          <h2 id="servers-title" className={`disp ${styles.h2}`}>
            Can it manage my servers too?
          </h2>
          <p className={styles.lead}>
            Yes: supervisord on your Linux servers over SSH, each in its own tab. Nothing to install
            there, and production servers ask first.
          </p>
          <p className={styles.body}>
            Visor uses your own keys, your SSH agent and <code className="mono">~/.ssh/config</code>.
            On a server, sudo runs only if you turn on <strong>Use sudo</strong>, and a <strong>Read only</strong> server changes nothing.
          </p>
          <Link className={styles.more} href="/docs/remote-servers/">
            Add your first server
          </Link>
        </div>
        <Screen
          name="remote-servers"
          className={styles.splitShot}
          alt="Visor’s Remote servers page, with the server staging connected over SSH and This Mac and staging as tabs along the top"
        />
      </div>
    </section>
  );
}
