import styles from "./TrustStrip.module.css";

const facts = [
  {
    title: "Talks to supervisord directly",
    text: "Over the same XML-RPC socket supervisorctl uses. Nothing to install next to supervisord.",
  },
  {
    title: "Never runs sudo for you",
    text: "When something needs admin rights, Doctor shows the command and why. You run it.",
  },
  {
    title: "Your data stays on your machine",
    text: "No account, no telemetry. Passwords live in the Keychain or your keyring.",
  },
];

export function TrustStrip() {
  return (
    <section aria-label="How Visor connects" className={styles.strip}>
      <ul className={styles.grid}>
        {facts.map((f) => (
          <li key={f.title} className={styles.fact}>
            <div className={styles.title}>{f.title}</div>
            <div className={styles.text}>{f.text}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
