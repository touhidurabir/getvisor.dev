import Image from "next/image";
import { shotSrc, shots, type ShotName } from "@/docs/shots";
import styles from "./Landing.module.css";

type Props = {
  name: ShotName;
  alt: string;
  /** The hero's screenshot loads at once; every other one waits until it's near. */
  eager?: boolean;
  /** The CSS width it is drawn at, for `sizes`. */
  sizes?: string;
  className?: string;
};

/**
 * A real Visor screenshot on the landing page, in both themes; globals.css
 * shows the one that matches (.shot-dark / .shot-light). It sits in a slot,
 * so a newer capture can replace it without touching the layout.
 */
export function Screen({ name, alt, eager, sizes = "(min-width: 60rem) 60vw, 100vw", className }: Props) {
  const s = shots[name];
  const loading = eager ? "eager" : "lazy";
  return (
    <div
      className={`${styles.screen} ${className ?? ""}`}
      data-slot={name}
      data-kind="product"
      data-alt={alt}
      style={{ aspectRatio: `${s.width} / ${s.height}` }}
    >
      <Image className="shot-dark" src={shotSrc(name, "dark")} width={s.width} height={s.height} alt={alt} loading={loading} sizes={sizes} />
      <Image className="shot-light" src={shotSrc(name, "light")} width={s.width} height={s.height} alt={alt} loading={loading} sizes={sizes} />
    </div>
  );
}
