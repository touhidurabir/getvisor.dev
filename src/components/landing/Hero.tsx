import { PopoverMock } from "./PopoverMock";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <span className="eyebrow">Free · Open source soon · macOS and Linux</span>
        <h1 id="hero-title" className={`disp ${styles.title}`}>
          supervisord, right in your menu bar.
        </h1>
        <p className={styles.lede}>
          Visor watches every process, follows its logs and explains its config in plain
          English, on your Mac or Linux desktop and on your servers. Start, stop and fix
          things without remembering a single supervisorctl flag.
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
        <p className={styles.small}>
          Apple Silicon and Intel · Ubuntu 24.04+ and Fedora 40+ · No account needed
        </p>
      </div>
      <PopoverMock />
    </section>
  );
}
