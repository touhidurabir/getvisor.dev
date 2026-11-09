import styles from "./Table.module.css";

type Props = {
  /** Read out by screen readers; also names the scroll box. */
  caption: string;
  head: string[];
  /** The body rows, as <tr> elements written in the .mdx file. */
  children: React.ReactNode;
};

/**
 * A docs table in a box that scrolls sideways on narrow screens. The box is
 * focusable so keyboard users can scroll it too.
 */
export function Table({ caption, head, children }: Props) {
  return (
    <div className={styles.wrap} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.table}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
