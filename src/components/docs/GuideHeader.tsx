import Image from "next/image";
import Link from "next/link";
import { PulseMark } from "@/components/PulseMark";
import type { DocEntry } from "@/docs/nav";
import { site } from "@/site.config";
import styles from "./GuideHeader.module.css";

type Props = {
  page: DocEntry;
  /** Left out when git has no history to date the guide (see lastmod.ts). */
  published?: Date;
  updated?: Date;
  /** Minutes to read. */
  minutes: number;
};

const day = (d: Date) => d.toISOString().slice(0, 10);

function Time({ date }: { date: Date }) {
  return (
    <time dateTime={date.toISOString()}>
      {date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })}
    </time>
  );
}

/**
 * A guide's top, in place of the crumb and h1: a short cover band with the
 * Visor logo, the title and summary, and a real Visor screen; under it who
 * wrote it, when, how long it takes, and the topics.
 */
export function GuideHeader({ page, published, updated, minutes }: Props) {
  // The same day twice says nothing: show Updated only when it differs.
  const showUpdated = updated && (!published || day(updated) !== day(published));
  return (
    <div className={styles.wrap}>
      <div className={styles.band}>
        <div className={styles.words}>
          <Link href="/guides/" className={styles.brand}>
            <PulseMark size={28} />
            Visor guides
          </Link>
          <div>
            <h1 className={`disp ${styles.title}`}>{page.title}</h1>
            <p className={styles.summary}>{page.summary}</p>
          </div>
        </div>
        <Image
          className={styles.screen}
          src={`/images/guides/${page.slug}.jpg`}
          width={1000}
          height={1000}
          priority
          alt={page.coverAlt ?? ""}
        />
      </div>
      <div className={styles.byline}>
        <a className={styles.author} href={site.maker.url} rel="author">
          <Image
            className={styles.photo}
            src={site.maker.photo}
            width={48}
            height={48}
            loading="eager"
            alt=""
          />
          <span className={styles.who}>
            <span className={styles.name}>{site.maker.name}</span>
            <span className={styles.role}>{site.maker.role}</span>
          </span>
        </a>
        <p className={styles.facts}>
          {published ? (
            <span>
              Published <Time date={published} />
            </span>
          ) : null}
          {showUpdated ? (
            <span>
              Updated <Time date={updated} />
            </span>
          ) : null}
          <span>
            <b>{minutes} min</b> read
          </span>
        </p>
      </div>
      {page.keywords?.length ? (
        <ul className={styles.tags} aria-label="Topics">
          {page.keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
