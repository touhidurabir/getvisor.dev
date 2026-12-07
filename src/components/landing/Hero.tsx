import { Screen } from "./Screen";
import styles from "./Landing.module.css";

/** The first screen: the head, one line and the download, beside the real menu-bar popover. */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <h1 id="hero-title" className={`disp ${styles.display}`}>
            supervisord, right in your menu bar.
          </h1>
          <p className={styles.lead}>
            A free, open-source supervisord GUI for macOS and Linux. Watch processes, follow logs and fix configs on your computer, on your servers, or both.
          </p>
          <div className={styles.actions}>
            <a className="btn btn-primary" href="#download">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              Download for macOS
            </a>
            <a className="btn" href="#platforms">
              Linux packages
            </a>
          </div>
        </div>
        <div className={styles.heroStage}>
          <Screen name="dashboard" eager sizes="(min-width: 60rem) 640px, 0px" className={styles.heroBack} alt="" />
          <Screen
            name="popover"
            eager
            sizes="400px"
            className={styles.popover}
            alt="Visor’s menu-bar popover: This Mac and 1 server, two failing processes under Needs attention, then each config file with its processes and their Start, Stop and Restart buttons"
          />
        </div>
      </div>
    </section>
  );
}
