import styles from "./Section.module.css";

type Props = {
  num: string;
  id: string;
  children: React.ReactNode;
};

/** The section number in mono, then the heading. */
export function SectionHead({ num, id, children }: Props) {
  return (
    <div className={styles.head}>
      <span className="num">{num}</span>
      <h2 id={id} className={`disp ${styles.title}`}>
        {children}
      </h2>
    </div>
  );
}
