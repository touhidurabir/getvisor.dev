import styles from "./PopoverMock.module.css";

type Row = {
  name: string;
  copies?: number;
  status: string;
  state: "ok" | "bad" | "idle";
  actions: string[];
};

const attention: Row[] = [
  { name: "reports-sync", status: "Fatal · failing 3m", state: "bad", actions: ["Start"] },
];

const shop: Row[] = [
  { name: "shop-horizon", status: "Running · up 2h 14m", state: "ok", actions: ["Stop", "Restart"] },
  { name: "shop-queue", copies: 4, status: "4 of 4 running", state: "ok", actions: ["Stop", "Restart"] },
  { name: "shop-scheduler", status: "Stopped", state: "idle", actions: ["Start"] },
];

function ProcessRow({ row }: { row: Row }) {
  return (
    <div className={`${styles.row} ${row.state === "bad" ? styles.rowBad : ""}`}>
      <span className={`dot ${styles[row.state]}`} />
      <div className={styles.text}>
        <div className={`mono ${styles.name}`}>
          {row.name}
          {row.copies ? <span className={styles.copies}> ×{row.copies}</span> : null}
        </div>
        <div className={row.state === "bad" ? styles.statusBad : styles.status}>{row.status}</div>
      </div>
      {row.actions.map((a) => (
        <span key={a} className={styles.mini}>
          {a}
        </span>
      ))}
    </div>
  );
}

/**
 * A drawing of the menu-bar popover, in HTML and CSS. It is one image to
 * assistive tech (role="img"), so nothing inside is interactive.
 * The bell beside a config name is the per-config watch toggle; filled
 * means Visor notifies you about that file.
 */
export function PopoverMock() {
  return (
    <div
      className={styles.wrap}
      role="img"
      aria-label="Visor’s menu-bar popover: reports-sync needs attention, and the watched config shop.ini lists shop-horizon and shop-queue running and shop-scheduler stopped."
    >
      <div className={styles.menubar}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />
        </svg>
        <span className={styles.trayIcon}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M5 12.5h3.5l1.5-3 2.5 6 1.5-4 1 1H19" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={styles.badge} />
        </span>
        <span className={`mono ${styles.clock}`}>Thu 10:42</span>
      </div>
      <div className={`card ${styles.panel}`}>
        <div className={`eyebrow ${styles.group}`}>Needs attention</div>
        {attention.map((r) => (
          <ProcessRow key={r.name} row={r} />
        ))}
        <div className={styles.configHead}>
          <span className="eyebrow">shop.ini</span>
          <span className={styles.bell}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" fill="none" />
            </svg>
          </span>
        </div>
        {shop.map((r) => (
          <ProcessRow key={r.name} row={r} />
        ))}
        <div className={styles.footer}>
          <span className={styles.mini}>Restart all</span>
          <span className={styles.mini}>Apply changes</span>
          <span className={styles.grow} />
          <span className={styles.mini}>Open Visor…</span>
        </div>
      </div>
    </div>
  );
}
