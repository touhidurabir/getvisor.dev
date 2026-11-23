import { SectionHead } from "./SectionHead";
import section from "./Section.module.css";
import styles from "./Faq.module.css";

const questions = [
  {
    q: "Is Visor free?",
    a: "Yes, with no account and no paid tier. The source code goes public under the AGPL-3.0 licence soon.",
  },
  {
    q: "Does it replace supervisord or supervisorctl?",
    a: "It replaces supervisorctl for day-to-day use. supervisord keeps running your processes; Visor talks to it the same way supervisorctl does.",
  },
  {
    q: "Can Visor manage supervisord on my servers?",
    a: "Yes, on Linux servers over SSH, with your own keys. Nothing is installed on the server, and each server opens in its own tab.",
  },
  {
    q: "Does it work with Claude Code or Codex?",
    a: "Yes, through its MCP server, which is off by default. You choose what AI tools may do on each machine, and Visor can ask you before each change.",
  },
  {
    q: "Do my logs go to an AI?",
    a: "Only to the AI tool you connect, and only from machines you allow. Environment values in configs stay hidden unless you allow them.",
  },
  {
    q: "Will it change my supervisord.conf?",
    a: "No. Visor edits program configs in your include folder, shows you the diff and keeps a backup. It never edits the [supervisord] section.",
  },
  {
    q: "My supervisord runs as root. Will it work?",
    a: "Doctor explains your options: running supervisord as your user, opening its socket to your user (on Linux, to a group you’re in), or a password-protected local port. It shows the commands and leaves running them to you.",
  },
  {
    q: "Why does macOS warn me when I open it?",
    a: "The beta isn’t signed with an Apple Developer ID yet. Open it once from System Settings › Privacy & Security, and macOS remembers your choice.",
  },
  {
    q: "Is there a Windows version?",
    a: "No. supervisord doesn’t run on Windows, so Visor is for macOS and Linux.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${section.section} ${section.narrow}`}>
      <SectionHead num="06" id="faq-title">
        Questions
      </SectionHead>
      <div className={styles.list}>
        {questions.map(({ q, a }) => (
          <details key={q} className={styles.item}>
            <summary className={styles.summary}>
              {q}
              <span className={styles.chev} aria-hidden="true">
                +
              </span>
            </summary>
            <p className={styles.answer}>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
