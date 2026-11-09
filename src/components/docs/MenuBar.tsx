import { menuBarStates } from "@/docs/menu-bar-states";
import styles from "./MenuBar.module.css";

/*
 * The drawing on "The menu bar" page: the four states of the menu-bar icon,
 * from the DocsMenuBar board. The popover itself is a screenshot (<Shot>).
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
        {...menuBarStates[0]}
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
        {...menuBarStates[1]}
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
        {...menuBarStates[2]}
      />
      <Tile
        icon={
          <Icon label="Waiting icon: the ring alone">
            <Ring />
          </Icon>
        }
        {...menuBarStates[3]}
      />
    </ul>
  );
}
