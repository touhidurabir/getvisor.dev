import Image from "next/image";
import type { DocEntry } from "@/docs/nav";
import { ogImageFor } from "@/lib/metadata";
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

/** Under a guide's h1: its cover, who wrote it, when, how long it takes, and its topics. */
export function GuideHeader({ page, published, updated, minutes }: Props) {
  // The same day twice says nothing: show Updated only when it differs.
  const showUpdated = updated && (!published || day(updated) !== day(published));
  return (
    <div className={styles.head}>
      {/* The guide's cover, also its share card, so the page and a shared link look the same. */}
      <Image
        className={styles.cover}
        src={ogImageFor(page.href)}
        width={1200}
        height={630}
        alt={`${page.title}: ${page.summary}`}
      />
      <div className={styles.meta}>
        <a className={styles.author} href={site.maker.url} rel="author">
          <Image
            className={styles.photo}
            src={site.maker.photo}
            width={56}
            height={56}
            loading="eager"
            alt=""
          />
          <span className={styles.who}>
            <span className={styles.name}>{site.maker.name}</span>
            <span className={styles.role}>{site.maker.role}</span>
          </span>
        </a>
        <dl className={styles.facts}>
          {published ? (
            <div>
              <dt>Published</dt>
              <dd>
                <Time date={published} />
              </dd>
            </div>
          ) : null}
          {showUpdated ? (
            <div>
              <dt>Updated</dt>
              <dd>
                <Time date={updated} />
              </dd>
            </div>
          ) : null}
          <div>
            <dt>Read time</dt>
            <dd>{minutes} min</dd>
          </div>
        </dl>
        {page.keywords?.length ? (
          <ul className={styles.tags} aria-label="Topics">
            {page.keywords.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
