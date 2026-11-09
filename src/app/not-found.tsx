import Link from "next/link";
import type { Metadata } from "next";
import { PulseMark } from "@/components/PulseMark";
import { docs } from "@/docs/nav";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className={styles.main}>
      <PulseMark size={72} />
      <p className={`mono ${styles.code}`}>404</p>
      <h1 className={`disp ${styles.title}`}>This page isn’t here.</h1>
      <p className={styles.text}>
        The link may be old, or the page doesn’t exist yet. If you came for the docs,
        start from the docs home.
      </p>
      <div className={styles.actions}>
        <Link className="btn btn-primary" href="/">
          Go to the home page
        </Link>
        <Link className="btn" href={docs.home}>
          Read the docs
        </Link>
      </div>
    </main>
  );
}
