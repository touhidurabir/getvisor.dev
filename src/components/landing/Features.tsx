"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { ShotName } from "@/docs/shots";
import { Screen } from "./Screen";
import styles from "./Landing.module.css";

type Moment = {
  tab: string;
  shot: ShotName;
  alt: string;
  text: string[];
  /** The docs page that covers it, and the link's words. */
  more: { href: string; label: string };
};

const moments: Moment[] = [
  {
    tab: "Processes",
    shot: "dashboard",
    alt: "Visor’s dashboard: a health line, then each config file with its processes, their state, CPU and memory, how long, PID and a Watch bell; failing rows are tinted red",
    text: [
      "The menu-bar icon shows when something is starting, failing or stuck in a crash loop. One click starts, stops or restarts it, or sends it a signal, and each menu shows the supervisorctl command it stands for.",
      "Follow stdout and stderr as they’re written, with errors and warnings marked. Pause, search, clear or save them, with rotation handled for you.",
    ],
    more: { href: "/docs/processes/", label: "Read about processes and logs" },
  },
  {
    tab: "Configs",
    shot: "config-editor",
    alt: "A config open in Visor’s editor, with each line explained in plain English beside it and the save bar at the bottom",
    text: [
      "Every program and every line explained, straight from the file. No AI, no guessing, and the paths it points to are checked on disk.",
      "Add, edit, copy, import or remove a program config. Visor checks it, shows the diff, keeps a backup and applies it the way supervisorctl update does.",
      "Start from a template for a Laravel queue worker, Laravel Horizon, the Laravel scheduler, a Node app or any script.",
    ],
    more: { href: "/docs/configs/", label: "Read about configs" },
  },
  {
    tab: "CPU and memory",
    shot: "resources",
    alt: "The Resources card: a worker’s CPU and memory now, with the peak and average over the last hour, and a chart of the hour",
    text: ["See what each process uses with the workers it starts, now and over the last hour."],
    more: { href: "/docs/processes/#cpu-and-memory", label: "Read about CPU and memory" },
  },
  {
    tab: "Issues",
    shot: "issues",
    alt: "The Issues page listing a crash loop, an unexpected exit and two programs that can’t start, each with its process, when it started and its status",
    text: [
      "Hear about a fatal start, an unexpected exit or a crash loop as it happens, with every issue kept in one list.",
    ],
    more: { href: "/docs/issues/", label: "Read about issues" },
  },
  {
    tab: "Activity",
    shot: "activity",
    alt: "The Activity page: today’s changes, each marked By Visor or Outside Visor",
    text: ["A record of who changed what: Visor, someone outside it, or an AI tool."],
    more: { href: "/docs/activity/", label: "Read about Activity" },
  },
];

/**
 * What Visor shows, one real screen at a time behind a row of tabs. Without
 * JavaScript the first screen shows and the tabs do nothing.
 */
export function Features() {
  const [active, setActive] = useState(0);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % moments.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + moments.length) % moments.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = moments.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="features" aria-labelledby="features-title" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 id="features-title" className={`disp ${styles.h2}`}>
            What does Visor show you?
          </h2>
          <p className={styles.lead}>
            Everything supervisorctl does, and the parts it doesn’t, for whatever supervisord runs: Laravel
            queue workers and Horizon, Celery, Gunicorn or Node apps.
          </p>
        </div>

        <div role="tablist" aria-label="What Visor shows" className={styles.tabs}>
          {moments.map((m, i) => (
            <button
              key={m.tab}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {m.tab}
            </button>
          ))}
        </div>

        {moments.map((m, i) => (
          <div
            key={m.tab}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            hidden={i !== active}
            className={styles.panel}
          >
            <div className={styles.panelText}>
              {m.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <Link className={styles.more} href={m.more.href}>
                {m.more.label}
              </Link>
            </div>
            <Screen name={m.shot} alt={m.alt} sizes="(min-width: 60rem) 864px, 100vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
