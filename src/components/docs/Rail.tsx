"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/docs/content";
import styles from "./DocsShell.module.css";

/**
 * "On this page": the page's h2s, worked out when the site is built. While
 * the reader scrolls, the section in view is marked; without JavaScript the
 * list still works as plain links.
 */
export function Rail({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0 || !("IntersectionObserver" in window)) return;
    // A heading counts as current once it passes the top third of the window.
    const update = () => {
      const line = window.innerHeight / 3;
      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    const observer = new IntersectionObserver(update, { rootMargin: "0px 0px -66% 0px" });
    els.forEach((el) => observer.observe(el));
    window.addEventListener("hashchange", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", update);
    };
  }, [headings]);

  return (
    <nav aria-labelledby="on-this-page" className={styles.rail}>
      <p id="on-this-page" className={styles.railTitle}>
        On this page
      </p>
      <ul>
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={h.id === active ? styles.railActive : undefined}
              aria-current={h.id === active ? "location" : undefined}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
