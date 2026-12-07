import Link from "next/link";
import { Screen } from "./Screen";
import styles from "./Landing.module.css";

export function Servers() {
  return (
    <section aria-labelledby="servers-title" className={`${styles.section} ${styles.sectionL}`}>
      <div className={`${styles.container} ${styles.split}`}>
        <div className={styles.splitText}>
          <h2 id="servers-title" className={`disp ${styles.h2}`}>
            Can I use it with servers only?
          </h2>
          <p className={styles.lead}>
            Yes. You don’t need supervisord on your own computer: Visor manages it on your Linux
            servers over SSH, each in its own tab, with nothing to install there.
          </p>
          <p className={styles.body}>
            It uses your own keys, your SSH agent and <code className="mono">~/.ssh/config</code>.
            Production servers ask first, sudo runs only if you turn on <strong>Use sudo</strong>, and
            a <strong>Read only</strong> server changes nothing.
          </p>
          <Link className={styles.more} href="/docs/remote-servers/#use-visor-with-remote-servers-only">
            Use Visor with remote servers only
          </Link>
        </div>
        <Screen
          name="remote-only"
          className={styles.splitShot}
          alt="Visor opening on Remote servers: saved servers each with a Connect button, This Mac marked Not set up on its tab, and a This Mac isn’t set up card with Set up this Mac"
        />
      </div>
    </section>
  );
}
