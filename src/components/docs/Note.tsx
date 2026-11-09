import styles from "./Note.module.css";

type Props = {
  title: string;
  /** "warn" for things that stop people; "info" (the default) for the rest. */
  kind?: "info" | "warn";
  children: React.ReactNode;
};

/** A callout in the docs. */
export function Note({ title, kind = "info", children }: Props) {
  return (
    <div role="note" className={styles.note}>
      {kind === "warn" ? (
        <svg
          className={styles.warn}
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M12 3 2 20h20L12 3zM12 10v4M12 17v.01" />
        </svg>
      ) : (
        <svg
          className={styles.info}
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8v.01" />
        </svg>
      )}
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        {children}
      </div>
    </div>
  );
}
