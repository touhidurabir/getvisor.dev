"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CodeBlock.module.css";

type Props = {
  code: string;
  /** "sh" draws a $ prompt before each line; the prompt is never copied. */
  lang: string;
};

/** A code block with a Copy button. Without JavaScript it is still a plain block. */
export function CodeBlock({ code, lang }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const preRef = useRef<HTMLPreElement>(null);
  // A block with a line too long for the screen scrolls sideways; it then
  // takes keyboard focus so it can be scrolled without a mouse.
  const [scrolls, setScrolls] = useState(false);
  const shell = lang === "sh";
  const lines = code.split("\n");

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;
    const check = () => setScrolls(pre.scrollWidth > pre.clientWidth);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(pre);
    return () => observer.disconnect();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the text can still be selected by hand.
    }
  }

  return (
    <div className={styles.block}>
      <pre
        ref={preRef}
        className={styles.pre}
        tabIndex={scrolls ? 0 : undefined}
        role={scrolls ? "region" : undefined}
        aria-label={scrolls ? (shell ? "Commands" : "Code") : undefined}
      >
        <code>
          {shell
            ? lines.map((line, i) => (
                <span key={i}>
                  <span className={styles.prompt} aria-hidden="true">
                    ${" "}
                  </span>
                  {line}
                  {i < lines.length - 1 ? "\n" : null}
                </span>
              ))
            : code}
        </code>
      </pre>
      <button
        type="button"
        className={styles.copy}
        onClick={copy}
        aria-label={shell ? (lines.length > 1 ? "Copy commands" : "Copy command") : "Copy code"}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" role="status">
        {copied ? "Copied to the clipboard" : ""}
      </span>
    </div>
  );
}
