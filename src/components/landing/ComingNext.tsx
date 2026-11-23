import styles from "./Landing.module.css";

const items = [
  {
    when: "Planned",
    title: "Automatic updates",
    text: "Visor keeps itself up to date, with no trip back to the download page.",
  },
  {
    when: "Planned",
    title: "A signed Mac build",
    text: "Signed and notarized by Apple, so macOS opens Visor without the first-run warning.",
  },
  {
    when: "Later",
    title: "Memory and CPU warnings",
    text: "A heads-up when workers use too much, such as “Workers use 3.4 GB of 3.8 GB”.",
  },
];

/** What's next, three across, each with when it's due under its title. */
export function ComingNext() {
  return (
    <section aria-labelledby="next-title" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 id="next-title" className={`disp ${styles.h2}`}>
            What’s coming next?
          </h2>
        </div>
        <ul className={styles.next}>
          {items.map((i) => (
            <li key={i.title} className={styles.nextItem}>
              <h3 className={styles.h3}>{i.title}</h3>
              <p className={i.when === "Planned" ? styles.planned : styles.later}>{i.when}</p>
              <p className={styles.body}>{i.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
