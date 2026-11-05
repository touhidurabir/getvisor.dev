import styles from "./Faq.module.css";

/** A list of questions; each <Q> opens to its answer. Works without JavaScript. */
export function Faq({ children }: { children: React.ReactNode }) {
  return <div className={styles.faq}>{children}</div>;
}

export function Q({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details className={styles.item}>
      <summary className={styles.summary}>
        {q}
        <span className={styles.chev} aria-hidden="true">
          +
        </span>
      </summary>
      <div className={styles.answer}>{children}</div>
    </details>
  );
}
