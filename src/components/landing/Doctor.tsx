import section from "./Section.module.css";
import styles from "./Doctor.module.css";

type Check = { label: string; state: "done" | "attention" | "waiting" };

const checks: Check[] = [
  { label: "supervisord is installed", state: "done" },
  { label: "Config found", state: "done" },
  { label: "Socket reachable", state: "attention" },
  { label: "Include folder writable", state: "waiting" },
];

const stateText = { done: "Done", attention: "Needs attention", waiting: "Waiting" } as const;

function DoctorMock() {
  return (
    <div className={`card ${styles.mock}`} role="img" aria-label="Doctor’s checks with one fix">
      {checks.map((c) => (
        <div key={c.label} className={styles.check}>
          <span className={`dot ${styles[`dot_${c.state}`]}`} />
          <span className={c.state === "waiting" ? styles.labelWaiting : styles.label}>{c.label}</span>
          <span className={`${styles.result} ${styles[c.state]}`}>{stateText[c.state]}</span>
        </div>
      ))}
      <div className={styles.fix}>
        <div className={styles.fixTitle}>supervisord isn’t running</div>
        <div className={styles.fixText}>Start it as your user so Visor can reach its socket:</div>
        <code className={`mono ${styles.command}`}>brew services start supervisor</code>
        <div className={styles.fixActions}>
          <span className={styles.mini}>Copy</span>
          <span className={styles.mini}>Check again</span>
        </div>
      </div>
    </div>
  );
}

export function Doctor() {
  return (
    <section
      aria-labelledby="doctor-title"
      className={`${section.section} ${section.split} ${section.splitReverse}`}
    >
      <DoctorMock />
      <div className={section.copy}>
        <span className="num">03</span>
        <h2 id="doctor-title" className={`disp ${section.title}`}>
          When it won’t connect, Doctor says why.
        </h2>
        <p className={section.lede}>
          A missing install, a config in an odd place, a socket owned by root, a password it
          needs: each check names the problem and the fix in plain words. Visor never runs sudo
          behind your back.
        </p>
      </div>
    </section>
  );
}
