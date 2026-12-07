import Link from "next/link";
import { docs } from "@/docs/nav";
import { Screen } from "./Screen";
import styles from "./Landing.module.css";

/** What supervisorctl says when it can't connect, beside what Doctor shows. */
export function Doctor() {
  return (
    <section aria-labelledby="doctor-title" className={`${styles.section} ${styles.band}`}>
      <div className={`${styles.container} ${styles.split}`}>
        <div className={styles.splitText}>
          <h2 id="doctor-title" className={`disp ${styles.h2}`}>
            What if it won’t connect?
          </h2>
          <p className={styles.lead}>
            A missing install, a config in an odd place, a socket owned by root, a password it
            needs: each check names the problem and the fix in plain words. Visor never runs sudo
            behind your back.
          </p>
          <p className={styles.body}>
            Only using remote servers? Skip these checks and choose <strong>Connect to a server…</strong>
          </p>
          <figure className={styles.before}>
            <pre className={`mono ${styles.terminal}`}>
              <code>
                <span className={styles.prompt}>$ </span>supervisorctl status{"\n"}
                unix:///tmp/supervisor.sock no such file
              </code>
            </pre>
            <figcaption>supervisorctl, when the socket isn’t there.</figcaption>
          </figure>
          <Link className={styles.more} href={docs.doctor}>
            How Doctor works
          </Link>
        </div>
        <figure className={styles.after}>
          <Screen
            name="doctor"
            className={styles.splitShot}
            alt="Visor’s Doctor with one thing to fix: supervisord isn’t running, the fix card offers Start supervisord and Check again, and Your servers below lists saved servers with Connect"
          />
          <figcaption>Doctor checks the install, the config, the socket and its permissions.</figcaption>
        </figure>
      </div>
    </section>
  );
}
