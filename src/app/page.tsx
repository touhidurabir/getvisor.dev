import styles from "./page.module.css";

// Placeholder until the landing page lands.
export default function Home() {
  return (
    <main id="main" className={styles.main}>
      <h1 className={`disp ${styles.title}`}>Visor</h1>
      <p className={styles.lede}>supervisord, right in your menu bar. The site is on its way.</p>
    </main>
  );
}
