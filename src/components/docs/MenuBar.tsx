import styles from "./MenuBar.module.css";

/*
 * The drawings on "The menu bar" page: the four states of the menu-bar icon
 * and a sketch of the popover, from the DocsMenuBar board.
 */

function Ring() {
  return <circle cx="9" cy="9" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />;
}

function Pulse() {
  return (
    <path
      d="M4.3 9.2 H7 L8 7 L9.6 11.6 L10.7 8.6 L11.4 9.2 H13.7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** The cut-out behind the badge, in the tile's own colour. */
function Gap() {
  return <circle cx="14.73" cy="3.27" r="3.27" fill="var(--surface)" />;
}

function Icon({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg width="44" height="44" viewBox="0 0 18 18" role="img" aria-label={label} className={styles.icon}>
      {children}
    </svg>
  );
}

function Tile({ icon, name, text }: { icon: React.ReactNode; name: string; text: string }) {
  return (
    <li className={styles.tile}>
      {icon}
      <span className={styles.tileName}>{name}</span>
      <span className={styles.tileText}>{text}</span>
    </li>
  );
}

export function MenuBarIcons() {
  return (
    <ul className={styles.tiles}>
      <Tile
        icon={
          <Icon label="Normal icon: a ring around a pulse line">
            <Ring />
            <Pulse />
          </Icon>
        }
        name="Normal"
        text="Every process is running or stopped on purpose."
      />
      <Tile
        icon={
          <Icon label="Warning icon: the pulse with a hollow badge">
            <Ring />
            <Pulse />
            <Gap />
            <circle cx="14.73" cy="3.27" r="2.05" fill="none" stroke="currentColor" strokeWidth="0.82" />
          </Icon>
        }
        name="Hollow badge"
        text="Something is starting, stopping or retrying (STARTING, STOPPING or BACKOFF)."
      />
      <Tile
        icon={
          <Icon label="Error icon: the pulse with a filled badge">
            <Ring />
            <Pulse />
            <Gap />
            <circle cx="14.73" cy="3.27" r="2.45" fill="currentColor" />
          </Icon>
        }
        name="Filled badge"
        text="A process can’t start (FATAL), one exited with a code its config doesn’t expect, or supervisord isn’t answering."
      />
      <Tile
        icon={
          <Icon label="Waiting icon: the ring alone">
            <Ring />
          </Icon>
        }
        name="Ring alone"
        text="Visor hasn’t heard from supervisord yet."
      />
    </ul>
  );
}

function Row({ state, name, time }: { state: "bad" | "ok"; name: string; time: string }) {
  return (
    <div className={styles.row}>
      <span className={`${styles.dot} ${state === "bad" ? styles.dotBad : styles.dotOk}`} />
      <span className={`mono ${styles.name}`}>{name}</span>
      <span className={state === "bad" ? styles.timeBad : styles.time}>{time}</span>
    </div>
  );
}

export function PopoverSketch() {
  return (
    <figure
      className={styles.popover}
      role="img"
      aria-label="The popover: the server’s name with 1 failing, a Needs attention group, then each config file’s processes, and Restart all, Apply config changes and Open Visor at the bottom"
    >
      <div className={styles.head}>
        <span className={`${styles.dot} ${styles.dotBad}`} />
        <span className={styles.server}>Local</span>
        <span className={styles.badge}>1 failing</span>
      </div>
      <div className={styles.summary}>9 running · 1 stopped · up 3h 12m</div>
      <div className={styles.groupHead}>Needs attention</div>
      <Row state="bad" name="mailer" time="failing 3m" />
      <div className={styles.groupHead}>
        <span>acme-queue.ini</span>
        <span className={styles.watching}>Watching</span>
      </div>
      <Row state="ok" name="acme-queue_00" time="up 3h 12m" />
      <Row state="ok" name="acme-queue_01" time="up 3h 12m" />
      <div className={styles.foot}>
        <span className={styles.chip}>Restart all</span>
        <span className={styles.chip}>Apply config changes</span>
        <span className={styles.open}>Open Visor… ↗</span>
      </div>
    </figure>
  );
}
