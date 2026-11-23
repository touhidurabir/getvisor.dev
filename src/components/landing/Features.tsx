import { SectionHead } from "./SectionHead";
import section from "./Section.module.css";
import styles from "./Features.module.css";

type Feature = { title: string; text: string; icon: React.ReactNode };

const features: Feature[] = [
  {
    title: "Health at a glance",
    text: "The menu-bar icon shows when something is starting, failing or stuck in a crash loop. One click starts, stops or restarts it.",
    icon: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  },
  {
    title: "Live logs",
    text: "Follow stdout and stderr as they’re written. Pause, search, clear or save them, with rotation handled for you.",
    icon: <path d="M4 6h16M4 10h16M4 14h10M4 18h7" />,
  },
  {
    title: "Configs in plain English",
    text: "Every program and every line explained, straight from the file. No AI, no guessing, and the paths it points to are checked on disk.",
    icon: (
      <>
        <path d="M4 4h12l4 4v12H4z" />
        <path d="M8 12h8M8 16h5" />
      </>
    ),
  },
  {
    title: "Safe edits",
    text: "Add, edit, copy or remove a program config. Visor checks it, shows the diff, keeps a backup and applies it the way supervisorctl update does.",
    icon: (
      <>
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: "Issues and notifications",
    text: "Hear about a fatal start, an unexpected exit or a crash loop as it happens, with every issue kept in one list, and a record of who changed what, inside or outside Visor.",
    icon: (
      <>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
        <path d="M10 20a2 2 0 0 0 4 0" />
      </>
    ),
  },
  {
    title: "Your servers too",
    text: "supervisord on your Linux servers over SSH, each in its own tab. Nothing to install there, and production servers ask first.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </>
    ),
  },
  {
    title: "CPU and memory",
    text: "See what each process uses with the workers it starts, now and over the last hour.",
    icon: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </>
    ),
  },
  {
    title: "Works with your AI tools",
    text: "An MCP server for Claude Code, Codex and Cursor. You choose what each machine allows, and Visor asks before changes.",
    icon: (
      <>
        <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
      </>
    ),
  },
  {
    title: "Doctor",
    text: "Not connected? Doctor checks the install, the config, the socket and its permissions, and tells you the fix in one card.",
    icon: (
      <>
        <path d="M9 11l3 3 8-8" />
        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
      </>
    ),
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className={section.section}>
      <SectionHead num="01" id="features-title">
        Everything supervisorctl does, and the parts it doesn’t.
      </SectionHead>
      <ul className={styles.grid}>
        {features.map((f) => (
          <li key={f.title} className={`card ${styles.card}`}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              {f.icon}
            </svg>
            <h3 className={styles.title}>{f.title}</h3>
            <p className={styles.text}>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
