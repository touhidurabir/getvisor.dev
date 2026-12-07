import Link from "next/link";
import { docs } from "@/docs/nav";
import { site } from "@/site.config";
import { DownloadButtons } from "./DownloadButtons";
import styles from "./Landing.module.css";

/** The close: the downloads, macOS and Linux side by side, each button named for its system. */
export function Platforms() {
  const d = site.downloads;
  return (
    <section id="platforms" aria-labelledby="platforms-title" className={`${styles.section} ${styles.close}`}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 id="platforms-title" className={`disp ${styles.h2}`}>
            Where does it run?
          </h2>
        </div>
        <div id="download" className={styles.platforms}>
          <div className={styles.platform}>
            <h3 className={styles.h3}>macOS</h3>
            <p className={styles.body}>
              macOS 13 or later, on Apple Silicon and Intel, in one universal app. Works with Homebrew’s
              supervisor out of the box.
            </p>
            <div className={styles.buttons}>
              <DownloadButtons
                what="Download for Mac"
                items={[{ label: "Download for Mac", href: d.macDmg, primary: true }]}
              />
            </div>
            <p className={styles.small}>
              Visor isn’t signed by Apple yet, so macOS blocks it the first time.{" "}
              <Link href={`${docs.installMac}#open-it-the-first-time`}>How to open it</Link>
            </p>
          </div>
          <div className={styles.platform}>
            <h3 className={styles.h3}>Linux</h3>
            <p className={styles.body}>
              Ubuntu 24.04+ and Fedora 40+, on GNOME and KDE Plasma, x86_64. Pick the package for your
              system.
            </p>
            <div className={styles.buttons}>
              <DownloadButtons
                what="Linux downloads"
                items={[
                  { label: "Ubuntu / Debian (.deb)", href: d.linuxDeb, primary: true },
                  { label: "Fedora (.rpm)", href: d.linuxRpm },
                  { label: "Other distros (AppImage)", href: d.linuxAppImage },
                ]}
              />
            </div>
            <p className={styles.small}>
              <Link href={docs.installLinux}>How to install each package</Link>
            </p>
          </div>
        </div>
        <p className={`${styles.small} ${styles.checksums}`}>
          Every file has a <code>.sha256</code> checksum beside it on the{" "}
          <a href={site.links.release}>release page</a>. You need supervisord 4.x only on the machines Visor manages.
        </p>
      </div>
    </section>
  );
}
