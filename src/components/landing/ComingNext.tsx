import { SectionHead } from "./SectionHead";
import section from "./Section.module.css";
import styles from "./ComingNext.module.css";

const items = [
  {
    when: "Planned",
    title: "Remote servers",
    text: "Connect to supervisord on your servers over SSH, with your own keys. See what that user can and can’t do.",
  },
  {
    when: "Planned",
    title: "For coding agents",
    text: "An MCP server so Claude Code and Codex can check and restart your processes, with your say-so.",
  },
  {
    when: "Later",
    title: "CPU and memory",
    text: "Small graphs of what each process uses, and automatic updates.",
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
