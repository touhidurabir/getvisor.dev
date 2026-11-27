import Link from "next/link";
import { Screen } from "./Screen";
import styles from "./Landing.module.css";

export function AiTools() {
  return (
    <section aria-labelledby="ai-title" className={styles.section}>
      <div className={`${styles.container} ${styles.split} ${styles.splitFlip}`}>
        <Screen
          name="mcp-ask"
          className={styles.splitShot}
          alt="Visor asking: Claude Code wants to restart mailer-worker:mailer-worker_00 on This Mac, with Deny, Allow for 10 minutes and Allow"
        />
        <div className={styles.splitText}>
          <h2 id="ai-title" className={`disp ${styles.h2}`}>
            Can my AI tools help?
          </h2>
          <p className={styles.lead}>
            An MCP server with 26 tools for Claude Code, Codex and Cursor. You choose what each machine allows,
            and Visor asks before changes.
          </p>
          <p className={styles.body}>
            It’s off until you turn it on. AI tools see only the machines you allow, and what they
            read goes to your AI provider.
          </p>
          <Link className={styles.more} href="/docs/mcp/">
            Connect an AI tool
          </Link>
        </div>
      </div>
    </section>
  );
}
