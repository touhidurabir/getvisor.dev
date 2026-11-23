import { SectionHead } from "./SectionHead";
import section from "./Section.module.css";
import styles from "./ComingNext.module.css";

const items = [
  {
    when: "Planned",
    title: "Automatic updates",
    text: "Visor keeps itself up to date, with no trip back to the download page.",
  },
  {
    when: "Later",
    title: "Memory and CPU warnings",
    text: "A heads-up when workers use too much, such as “Workers use 3.4 GB of 3.8 GB”.",
  },
  {
    when: "Planned",
    title: "A signed Mac build",
    text: "Signed and notarized by Apple, so macOS opens Visor without the first-run warning.",
  },
];

export function ComingNext() {
  return (
    <section aria-labelledby="next-title" className={section.section}>
      <SectionHead num="05" id="next-title">
        Coming next.
      </SectionHead>
      <ul className={styles.grid}>
        {items.map((i) => (
          <li key={i.title} className={styles.item}>
            <span className="eyebrow">{i.when}</span>
            <h3 className={styles.title}>{i.title}</h3>
            <p className={styles.text}>{i.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
