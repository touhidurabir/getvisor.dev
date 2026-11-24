import Link from "next/link";
import { docs } from "@/docs/nav";
import { site } from "@/site.config";
import { DownloadButtons } from "./DownloadButtons";
import { Screen } from "./Screen";
import styles from "./Landing.module.css";

/** The close: the downloads for each system, beside one last screen. */
export function Platforms() {
  const d = site.downloads;
  return (
    <section id="platforms" aria-labelledby="platforms-title" className={`${styles.section} ${styles.close}`}>
      <div className={`${styles.container} ${styles.split}`}>
        <div className={styles.splitText}>
          <h2 id="platforms-title" className={`disp ${styles.h2}`}>
            Where does it run?
          </h2>
          <div id="download" className={styles.platforms}>
            <div className={styles.platform}>
              <h3 className={styles.h3}>macOS</h3>
              <p className={styles.body}>
                Apple Silicon and Intel, in one universal app. Works with Homebrew’s supervisor out of
                the box.
              </p>
              <div className={styles.buttons}>
                <DownloadButtons
                  what="Download .dmg"
                  items={[{ label: "Download .dmg", href: d.macDmg, primary: true }]}
                />
              </div>
              <p className={styles.small}>
                This beta isn’t signed by Apple yet. The first time, open it from System Settings ›
                Privacy &amp; Security › Open Anyway.{" "}
                <Link href={`${docs.installMac}#from-the-disk-image`}>How to open it</Link>
              </p>
            </div>
            <div className={styles.platform}>
              <h3 className={styles.h3}>Linux</h3>
              <p className={styles.body}>Ubuntu 24.04+ and Fedora 40+, on GNOME and KDE. x86_64 for now.</p>
              <div className={styles.buttons}>
                <DownloadButtons
                  what="AppImage, .deb and .rpm"
                  items={[
                    { label: "AppImage", href: d.linuxAppImage, primary: true },
                    { label: ".deb", href: d.linuxDeb },
                    { label: ".rpm", href: d.linuxRpm },
                  ]}
                />
              </div>
              <p className={styles.small}>Other distributions may work; tell us how it goes.</p>
            </div>
          </div>
        </div>
        <Screen
          name="config-explain"
          className={styles.splitShot}
          alt="A config’s Overview in Visor: the last error, then What this config does, one card per program, with the failing one open"
        />
      </div>
    </section>
  );
}
