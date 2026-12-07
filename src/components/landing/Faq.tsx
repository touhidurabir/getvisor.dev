import Link from "next/link";
import { docs } from "@/docs/nav";
import section from "./Landing.module.css";
import styles from "./Faq.module.css";

/** The questions people ask most; the docs FAQ has the rest. */
const questions = [
  {
    q: "Is Visor free?",
    a: "Yes, with no account and no paid tier. It’s open source, under the GNU AGPL-3.0.",
  },
  {
    q: "Do I need supervisord on my own computer?",
    a: "No, only on the machines you want to manage. On first launch, choose Connect to a server… and Visor opens on your servers from then on. You can set up your computer later.",
  },
  {
    q: "Does it replace supervisord or supervisorctl?",
    a: "It replaces supervisorctl for day-to-day use. supervisord keeps running your processes; Visor talks to it the same way supervisorctl does.",
  },
  {
    q: "Will it change my supervisord.conf?",
    a: "No. Visor never edits supervisord.conf. It only writes the program configs in your include folder, after showing you the diff, and keeps a backup.",
  },
  {
    q: "Does it need anything installed next to supervisord?",
    a: "No. It talks over the same XML-RPC socket supervisorctl uses, and on servers over SSH. Nothing to install next to supervisord.",
  },
  {
    q: "Will it run sudo?",
    a: "Never for you. When something needs admin rights, Doctor shows the command and why. You run it. On a server, sudo runs only if you turn on Use sudo.",
  },
  {
    q: "Does my data stay on my machine?",
    a: "Yes. No account, no telemetry. Passwords live in the Keychain or your keyring. AI tools see only the machines you allow, and what they read goes to your AI provider.",
  },
  {
    q: "Why does macOS warn me when I open it?",
    a: "Visor isn’t signed by Apple yet. Open it once from System Settings › Privacy & Security, and macOS remembers your choice.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${section.section} ${section.sectionL}`}>
      <div className={`${section.container} ${section.rowsLayout}`}>
        <div className={section.rowsHead}>
          <h2 id="faq-title" className={`disp ${section.h2}`}>
            What else do people ask?
          </h2>
          <Link className={section.more} href={docs.faq}>
            See every question
          </Link>
        </div>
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
      </div>
    </section>
  );
}
