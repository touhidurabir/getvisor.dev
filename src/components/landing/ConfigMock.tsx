import styles from "./ConfigMock.module.css";

function Folded({ name, status, text }: { name: string; status: string; text: string }) {
  return (
    <div className={`${styles.program} ${styles.folded}`}>
      <span className={styles.caret}>▸</span>
      <div className={styles.body}>
        <div className={styles.headline}>
          <span className={`mono ${styles.name}`}>{name}</span>
          <span className={styles.state}>
            <span className={`dot ${styles.ok}`} />
            {status}
          </span>
        </div>
        <div className={styles.summary}>{text}</div>
      </div>
    </div>
  );
}

/** A drawing of the explained config, one card per program. */
export function ConfigMock() {
  return (
    <div className={`card ${styles.mock}`} role="img" aria-label="A config explained program by program">
      <div className={styles.top}>
        <div className={styles.heading}>
          What this config does <span className={styles.meta}>· 4 programs · 1 error</span>
        </div>
        <div className={styles.note}>From the file, no AI</div>
      </div>

      <div className={styles.open}>
        <div className={`${styles.program} ${styles.failing}`}>
          <span className={styles.caret}>▾</span>
          <div className={styles.body}>
            <div className={styles.headline}>
              <span className={`mono ${styles.name}`}>reports-sync</span>
              <span className={`${styles.state} ${styles.fatal}`}>
                <span className={`dot ${styles.bad}`} />
                Fatal
              </span>
            </div>
            <div className={styles.summary}>
              Runs the Laravel command reports:sync and starts with supervisord.
            </div>
            <div className={styles.problem}>Can’t run: exited too quickly.</div>
          </div>
        </div>
        <div className={styles.lines}>
          <div className={styles.line}>
            <code className={`mono ${styles.code}`}>
              <span className={styles.punct}>[program:</span>
              <strong>reports-sync</strong>
              <span className={styles.punct}>]</span>
            </code>
            <span className={styles.says}>Starts a program section called reports-sync.</span>
          </div>
          <div className={styles.line}>
            <code className={`mono ${styles.code}`}>
              <span className={styles.key}>command</span>=php artisan reports:sync
            </code>
            <span className={styles.says}>Runs the Laravel command reports:sync.</span>
          </div>
          <div className={`${styles.line} ${styles.lineBad}`}>
            <code className={`mono ${styles.code}`}>
              <span className={styles.key}>directory</span>=/srv/reports
            </code>
            <span>
              <span className={styles.says}>Runs from /srv/reports.</span>
              <br />
              <span className={styles.errorWord}>Error.</span>{" "}
              <span className={styles.says}>This folder doesn’t exist.</span>
            </span>
          </div>
        </div>
      </div>

      <Folded
        name="shop-queue"
        status="4 of 4 running"
        text="Runs 4 copies of a Laravel queue worker and starts with supervisord."
      />
      <Folded
        name="shop-horizon"
        status="Running"
        text="Runs Laravel Horizon and starts with supervisord."
      />
    </div>
  );
}
