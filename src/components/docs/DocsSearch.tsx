"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { search, type SearchDoc, type SearchResult } from "@/docs/search";
import styles from "./DocsSearch.module.css";

const INDEX_URL = "/docs/search-index.json";

/** The header's search field, shown on docs and guide pages only. */
export function DocsSearch() {
  const pathname = usePathname();
  if (!pathname?.startsWith("/docs") && !pathname?.startsWith("/guides")) return null;
  return <SearchDialog />;
}

function subscribeNever() {
  return () => {};
}

function isApple() {
  return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
}

/**
 * Wraps each word that matched in <mark>. The search matches stems, so a word
 * is marked when it starts with one ("restart" marks "restarting").
 */
function highlight(text: string, terms: string[]): React.ReactNode {
  const stems = terms.filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (stems.length === 0) return text;
  const parts = text.split(new RegExp(`\\b((?:${stems.join("|")})[\\w’']*)`, "gi"));
  return parts.map((part, i) => (i % 2 === 1 ? <mark key={i}>{part}</mark> : part));
}

/**
 * The docs search: a button that looks like a search field, and a modal
 * <dialog> with a combobox and a list of results. Opens with a click, ⌘K or
 * Ctrl+K; the arrow keys move through the results, Enter opens one and
 * Escape closes. Focus goes back to where it was.
 */
function SearchDialog() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const apple = useSyncExternalStore(subscribeNever, isApple, () => true);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const listId = `search-list-${id}`;
  const titleId = `search-title-${id}`;

  // Results of one page sit together under its title, in the order of each
  // page's best hit; `results` is that order, which the arrow keys follow.
  const groups = useMemo(() => {
    const byPage = new Map<string, SearchResult[]>();
    for (const r of index ? search(index, query) : []) {
      byPage.set(r.page, [...(byPage.get(r.page) ?? []), r]);
    }
    return [...byPage].map(([page, items]) => ({ page, items }));
  }, [index, query]);
  const results: SearchResult[] = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const current = results.length > 0 ? Math.min(active, results.length - 1) : -1;

  const loadIndex = useCallback(async () => {
    if (index) return;
    try {
      const res = await fetch(INDEX_URL);
      if (!res.ok) throw new Error(String(res.status));
      setIndex((await res.json()) as SearchDoc[]);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [index]);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    }
    inputRef.current?.focus();
    inputRef.current?.select();
    void loadIndex();
  }, [loadIndex]);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // ⌘K / Ctrl+K anywhere on a docs page.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // However the dialog closes (Escape, a result, the backdrop), reset it and
  // give focus back without jumping the page.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    function onClose() {
      setQuery("");
      setActive(0);
      // Back to where focus was; to the search field when that was nowhere
      // (Safari doesn't focus a clicked button) or it has gone.
      const before = returnTo.current;
      const target = before && before !== document.body && before.isConnected ? before : triggerRef.current;
      target?.focus({ preventScroll: true });
      returnTo.current = null;
    }
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Keep the highlighted result in view.
  useEffect(() => {
    if (current < 0) return;
    document.getElementById(`${listId}-${current}`)?.scrollIntoView({ block: "nearest" });
  }, [current, listId]);

  function go(r: SearchResult) {
    close();
    router.push(r.href);
  }

  // Keep Tab inside the dialog: the browser alone would let it reach the
  // address bar.
  function onDialogKey(e: React.KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== "Tab") return;
    const focusable = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>("input, button:not([disabled])"),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length === 0) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((current + step + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (current >= 0) go(results[current]);
    }
  }

  let status = "";
  if (failed) status = "The search index didn’t load. Check your connection and try again.";
  else if (!index && query) status = "Loading…";
  else if (query.trim() && results.length === 0) status = `No results for “${query.trim()}”.`;
  else if (results.length > 0) status = `${results.length} result${results.length === 1 ? "" : "s"}`;

  return (
    <div className={styles.search} data-docs-search="">
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span className={styles.placeholder}>Search the docs</span>
        <kbd className={`mono ${styles.shortcut}`} aria-hidden="true">
          {apple ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onKeyDown={onDialogKey}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className={styles.panel}>
          {/* Labels the dialog; a <p>, so it isn't a heading ahead of the page's h1. */}
          <p id={titleId} className="sr-only">
            Search the docs
          </p>
          <div className={styles.field}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              ref={inputRef}
              className={styles.input}
              type="text"
              role="combobox"
              aria-label="Search the docs"
              aria-expanded={results.length > 0}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={current >= 0 ? `${listId}-${current}` : undefined}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Search the docs"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
            />
            <button
              type="button"
              className={styles.close}
              onClick={close}
              aria-label="Close search (Esc)"
            >
              Esc
            </button>
          </div>

          {results.length > 0 ? (
            <div id={listId} role="listbox" aria-label="Search results" className={styles.list}>
              {groups.map((g, gi) => (
                <div key={g.page} role="group" aria-labelledby={`${listId}-g${gi}`} className={styles.group}>
                  <div id={`${listId}-g${gi}`} className={styles.page}>
                    {g.page}
                  </div>
                  {g.items.map((r) => {
                    const i = results.indexOf(r);
                    return (
                      <div
                        key={r.key}
                        id={`${listId}-${i}`}
                        role="option"
                        aria-selected={i === current}
                        className={styles.option}
                        onClick={() => go(r)}
                        onMouseMove={() => i !== current && setActive(i)}
                      >
                        <span className={styles.title}>
                          <span className="sr-only">{r.page}: </span>
                          {r.heading ? highlight(r.heading, r.terms) : "Introduction"}
                        </span>
                        <span className={styles.snippet}>{highlight(r.snippet, r.terms)}</span>
                        <svg
                          className={styles.enter}
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d="M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4" />
                        </svg>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : null}

          <div className={styles.foot}>
            <p className={styles.status} role="status">
              {status}
              {results.length > 0 ? <span className="sr-only">. Use the up and down arrows to choose one.</span> : null}
            </p>
            {results.length > 0 ? (
              <p className={styles.keys} aria-hidden="true">
                <span><kbd>↑</kbd><kbd>↓</kbd> to choose</span>
                <span><kbd>↵</kbd> to open</span>
                <span><kbd>esc</kbd> to close</span>
              </p>
            ) : null}
          </div>
        </div>
      </dialog>
    </div>
  );
}
