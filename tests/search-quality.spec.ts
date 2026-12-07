import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { search, snippetAround, type SearchDoc } from "../src/docs/search";
import { OUT } from "./site";

/**
 * What people type, and where it should land. The first result has to start
 * with the expected link, so a docs edit that buries an answer shows up here.
 * Add a line when someone searches for something and doesn't find it.
 */
const cases: [query: string, expected: string][] = [
  ["doctor", "/docs/doctor/"],
  ["permission denied", "/docs/troubleshooting/#permission-denied"],
  ["permision denied", "/docs/troubleshooting/#permission-denied"], // a typo
  ["how do I restart a process", "/docs/processes/"], // a question
  ["restart crashed process", "/docs/issues/#crash-loops"],
  ["crashloop", "/docs/issues/#crash-loops"], // run together
  ["uninstall", "/docs/install-macos/#update-or-remove-visor"], // the docs say "remove"
  ["how do I uninstal visor", "/docs/install-macos/#update-or-remove-visor"], // and misspelt
  ["dark mode", "/docs/settings/"], // the docs say "Appearance"
  ["hotkeys", "/docs/shortcuts/"],
  ["tail log", "/docs/processes/#the-logs-tab"],
  ["supervisor isnt running", "/docs/troubleshooting/#supervisord-isnt-running"],
  ["homebrew", "/docs/install-macos/"],
  ["notifications not showing", "/docs/issues/#notifications"],
  ["mac says cant be opened", "/docs/troubleshooting/#macos-says-visor-cant-be-opened"],
  ["numprocs", "/guides/supervisord-config-options/#numprocs"], // the guide explains it best
  ["windows", "/docs/faq/"],
  ["notif", "/docs/issues/"], // still typing
  ["celery beat", "/guides/celery/"], // a guide
  ["remote only", "/docs/remote-servers/#use-visor-with-remote-servers-only"],
  ["without supervisord", "/docs/faq/#setup-and-permissions"], // "Can I use Visor without supervisord on my computer?"
  ["no local supervisord", "/docs/faq/#setup-and-permissions"],
];

const index = JSON.parse(
  readFileSync(path.join(OUT, "docs", "search-index.json"), "utf8"),
) as SearchDoc[];

for (const [query, expected] of cases) {
  test(`search "${query}" leads to ${expected}`, () => {
    const results = search(index, query);
    expect(results[0]?.href ?? "(no results)").toMatch(new RegExp(`^${expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
  });
}

test("a word that isn't in the docs finds nothing", () => {
  expect(search(index, "xylophone")).toEqual([]);
});

test("snippets cut at whole words and drop list dashes", () => {
  const text = "Production servers ask first. - Read only servers show no actions and change no config at all, ever, anywhere.";
  const snip = snippetAround(text, ["action"], 20);
  expect(snip).toBe("…servers show no actions and change no config…");
});
