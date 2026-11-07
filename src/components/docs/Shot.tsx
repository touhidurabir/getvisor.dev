import Image from "next/image";
import { shotSrc, shots, type ShotName } from "@/docs/shots";
import styles from "./Shot.module.css";

type Props = {
  name: ShotName;
  /** What the screenshot shows, for screen readers. */
  alt: string;
  /** An optional line under the image. */
  caption?: string;
  /** The widest it may show at, in CSS pixels; defaults to its own width. */
  width?: number;
};

/**
 * A screenshot of Visor in the docs. Both themes are in the page; CSS shows
 * the one that matches the site's theme (globals.css, .shot-light / .shot-dark),
 * and the hidden one is never downloaded because it is lazy and not displayed.
 */
export function Shot({ name, alt, caption, width }: Props) {
  const s = shots[name];
  return (
    <figure className={styles.figure} style={{ maxWidth: width ?? s.width }}>
      <div className={styles.frame}>
        <Image
          className={`shot-dark ${styles.img}`}
          src={shotSrc(name, "dark")}
          width={s.width}
          height={s.height}
          alt={alt}
          loading="lazy"
        />
        <Image
          className={`shot-light ${styles.img}`}
          src={shotSrc(name, "light")}
          width={s.width}
          height={s.height}
          alt={alt}
          loading="lazy"
        />
      </div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
