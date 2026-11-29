import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocsShell } from "@/components/docs/DocsShell";
import { docGroups, docHref, type DocPage } from "@/docs/nav";
import { shots, thumbSrc, type ShotName } from "@/docs/shots";
import { slugify } from "@/docs/slug";
import { JsonLd, docsHomeJsonLd } from "@/lib/jsonld";
import { shareMetadata } from "@/lib/metadata";
import styles from "./home.module.css";

const description =
  "How to install Visor on macOS and Linux, get through first run with Doctor, and use the menu bar, processes, configs, issues and settings.";

const title = "Visor docs: supervisord GUI for macOS and Linux";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...shareMetadata({ title, description, path: "/docs/" }),
};

/* Line icons (24 × 24, stroked), drawn to match the app's. */
const icons: Record<string, ReactNode> = {
  "install-macos": (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M2 20h20" />
    </>
  ),
  "install-linux": (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  doctor: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.9" />
    </>
  ),
  settings: <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />,
  shortcuts: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
    </>
  ),
  troubleshooting: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z" />
  ),
  faq: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" />
    </>
  ),
};

/* The guides share one icon: an open book. */
const guideIcon = <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />;

function Icon({ slug }: { slug: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[slug] ?? guideIcon}
    </svg>
  );
}

/* Getting started is a path: install on one system, then Doctor. */
const steps: Record<string, string> = {
  "install-macos": "Step 1 · Mac",
  "install-linux": "Step 1 · Linux",
  doctor: "Step 2",
};

/* The everyday pages each show the screen they're about. */
const pageShots: Record<string, ShotName> = {
  "menu-bar": "popover",
  processes: "dashboard",
  configs: "config-explain",
  issues: "issues",
  "remote-servers": "remote-servers",
  activity: "activity",
  mcp: "mcp",
};

const intros: Record<string, string> = {
  "Get started": "Install Visor for your system, then let Doctor check the setup.",
  "Use Visor": "The screens you’ll use every day.",
  Reference: "Settings, keys and answers when something’s off.",
  Guides: "supervisord how-tos, with the plain fix first and the Visor way after.",
};

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      →
    </span>
  );
}

function StepCard({ page }: { page: DocPage }) {
  return (
    <li>
      <Link href={docHref(page.slug)} className={`${styles.card} ${styles.step}`}>
        <span className={styles.iconTile}>
          <Icon slug={page.slug} />
        </span>
        <span className={styles.eyebrow}>{steps[page.slug]}</span>
        <span className={styles.cardTitle}>
          {page.title}
        </span>
        <span className={styles.summary}>{page.summary}</span>
      </Link>
    </li>
  );
}

function Thumb({ name }: { name: ShotName }) {
  const s = shots[name];
  const narrow = s.width < 600;
  return (
    <span className={`${styles.thumb} ${narrow ? styles.thumbNarrow : ""}`} aria-hidden="true">
      {(["dark", "light"] as const).map((theme) => (
        <Image
          key={theme}
          className={`shot-${theme} ${styles.thumbImg}`}
          src={thumbSrc(name, theme)}
          width={s.width}
          height={s.height}
          alt=""
          loading="lazy"
        />
      ))}
    </span>
  );
}

function ShotCard({ page }: { page: DocPage }) {
  return (
    <li>
      <Link href={docHref(page.slug)} className={`${styles.card} ${styles.shotCard}`}>
        <Thumb name={pageShots[page.slug]} />
        <span className={styles.shotBody}>
          <span className={styles.cardTitle}>
            {page.title}
            </span>
          <span className={styles.summary}>{page.summary}</span>
        </span>
      </Link>
    </li>
  );
}

function RefRow({ page }: { page: DocPage }) {
  return (
    <li>
      <Link href={docHref(page.slug)} className={`${styles.card} ${styles.ref}`}>
        <span className={styles.iconTile}>
          <Icon slug={page.slug} />
        </span>
        <span className={styles.refText}>
          <span className={styles.cardTitle}>{page.title}</span>
          <span className={styles.summary}>{page.summary}</span>
        </span>
        <Arrow />
      </Link>
    </li>
  );
}

const listClass: Record<string, string> = {
  "Get started": styles.steps,
  "Use Visor": styles.shotGrid,
  Reference: styles.refGrid,
  Guides: styles.refGrid,
};

export default function DocsHome() {
  return (
    <DocsShell crumb="Docs" title="Visor docs">
      <JsonLd data={docsHomeJsonLd()} />
      <p>
        How to install Visor, get it talking to supervisord, and use it day to day. New here? Pick
        the install page for your system, then let Doctor check the rest.
      </p>
      {docGroups.map((g) => {
        const id = slugify(g.title);
        return (
          <section key={g.title} className={styles.group} aria-labelledby={id}>
            <h2 id={id} className={styles.groupTitle}>
              {g.title}
            </h2>
            <p className={styles.intro}>{intros[g.title]}</p>
            <ul className={`${styles.list} ${listClass[g.title]}`}>
              {g.pages.map((p) =>
                steps[p.slug] ? (
                  <StepCard key={p.slug} page={p} />
                ) : pageShots[p.slug] ? (
                  <ShotCard key={p.slug} page={p} />
                ) : (
                  <RefRow key={p.slug} page={p} />
                ),
              )}
            </ul>
          </section>
        );
      })}
    </DocsShell>
  );
}
