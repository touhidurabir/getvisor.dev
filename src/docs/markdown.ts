import { readFileSync } from "node:fs";
import path from "node:path";
import { site } from "@/site.config";
import { menuBarStates } from "./menu-bar-states";
import { type DocEntry, docGroups, docPages, guidePages } from "./nav";
import { shotSrc, type ShotName } from "./shots";
import { withVersion } from "./version";

/**
 * The docs as plain Markdown, for /llms.txt and /llms-full.txt (llmstxt.org).
 * Runs only while the site is built. The .mdx files keep to plain Markdown
 * plus a few components, so each component becomes the Markdown it stands for.
 */

const CONTENT_DIR = path.join(process.cwd(), "src", "docs", "content");

const abs = (p: string) => new URL(p, site.url).toString();

function attr(tag: string, name: string): string | undefined {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

/** `<Table caption="…" head={["A", "B"]}> <tr><td>…</td></tr> </Table>` to a Markdown table. */
function table(open: string, body: string): string {
  const head = [...(open.match(/\bhead=\{\[([^\]]*)\]\}/)?.[1] ?? "").matchAll(/"([^"]*)"/g)].map(
    (m) => m[1],
  );
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) =>
    [...r[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map((c) => c[1].replace(/\|/g, "\\|").trim()),
  );
  const caption = attr(open, "caption");
  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  return [
    caption ? `${caption}:\n` : "",
    line(head),
    line(head.map(() => "---")),
    ...rows.map(line),
  ].join("\n");
}

/** One docs page's body (without its title) as Markdown. */
export function pageMarkdown(slug: string): string {
  let md = readFileSync(path.join(CONTENT_DIR, `${slug}.mdx`), "utf8");

  // Code is filled in with the version, like the rendered page does.
  md = md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (code) => withVersion(code));

  md = md
    // MDX import/export lines go, but not the same words inside a code block (`export VISOR_TOKEN=…`).
    .replace(/```[\s\S]*?```|^(?:import|export)\s.*$/gm, (m) => (m.startsWith("```") ? m : ""))
    .replace(/<Table\b([^>]*)>([\s\S]*?)<\/Table>/g, (_, open: string, body: string) =>
      table(open, body),
    )
    .replace(/<Shot\b[^>]*\/>/g, (tag) => {
      const name = attr(tag, "name") as ShotName;
      return `![${attr(tag, "alt") ?? ""}](${abs(shotSrc(name, "light"))})`;
    })
    .replace(/<MenuBarIcons\s*\/>/g, () =>
      menuBarStates.map((s) => `- **${s.name}**: ${s.text}`).join("\n"),
    )
    // A Note becomes a blockquote: its title in bold, then every line of its body quoted.
    .replace(/<Note\b([^>]*)>([\s\S]*?)<\/Note>/g, (_, open: string, body: string) =>
      [`**${attr(open, "title") ?? "Note"}**`, "", ...body.trim().split("\n")]
        .map((line) => (line ? `> ${line}` : ">"))
        .join("\n"),
    )
    .replace(/<Q\b([^>]*)>/g, (_, open: string) => `### ${attr(open, "q") ?? ""}`)
    .replace(/<\/?(Q|Faq)\b[^>]*>/g, "")
    .replace(/<kbd>([^<]*)<\/kbd>/g, "$1")
    // Site links become absolute, so they work outside the site.
    .replace(/\]\((\/[^)]*)\)/g, (_, p: string) => `](${abs(p)})`);

  return md.replace(/\n{3,}/g, "\n\n").trim();
}

const INTRO = `> Visor is a free, open-source GUI for supervisord (Supervisor), the process control system: a menu-bar and tray app for macOS and Linux. Developers use it for the queue workers and background programs supervisord runs, such as Laravel queue workers and Horizon, Celery, Gunicorn and Node apps. It watches every process, follows its logs, explains each program config in plain English, checks configs before saving and keeps a backup of every change. Doctor, its first-run checklist, finds problems with the connection to supervisord and shows how to fix them.

Visor manages supervisord on your own computer, on Linux servers over SSH, or both. supervisord is needed only on the machines it manages, so someone with only servers installs nothing else on their computer: on first launch, Connect to a server… opens Remote servers, and the computer reads "Not set up" until it gets a supervisord. On a computer, Visor talks to supervisord the same way supervisorctl does, over its socket or a local port. Each server opens in its own tab, with nothing installed on the server. It shows each process's CPU and memory, records who changed what in Activity, and has an MCP server so AI tools such as Claude Code, Codex and Cursor can read and manage supervisord, with access set per machine. It runs on macOS 13 or later (Apple Silicon and Intel) and on Linux (Ubuntu 24.04+ and Fedora 40+, x86_64). It needs no account. It is open source under the GNU AGPL-3.0 (or later), at https://github.com/touhidurabir/visor, and the downloads are on the release page there.`;

const m = site.maker;
const MAKER = `Visor, its docs and the guides are made by ${m.name} (${m.url}), a ${m.jobTitle.toLowerCase()} in Dhaka, Bangladesh. Elsewhere: ${m.profiles.join(", ")}.`;

/** /llms.txt: what Visor is and an index of the docs. */
export function llmsIndex(): string {
  const section = (title: string, pages: DocEntry[]) =>
    [`## ${title}`, "", ...pages.map((p) => `- [${p.title}](${abs(p.href)}): ${p.description}`)].join(
      "\n",
    );
  const groups = [
    ...docGroups.map((g) => section(g.title, docPages.filter((p) => p.group === g.title))),
    section("Guides", guidePages),
  ];
  return [
    "# Visor",
    "",
    INTRO,
    "",
    MAKER,
    "",
    `- [Home page](${abs("/")}): what Visor does, the platforms and the downloads`,
    `- [Docs home](${abs("/docs/")}): every docs page by topic`,
    `- [Guides](${abs("/guides/")}): supervisord how-tos, such as Laravel Horizon on a Mac and Celery`,
    `- [Full docs as one file](${abs("/llms-full.txt")}): every page below, in Markdown`,
    "",
    "Each docs page and guide is also served as Markdown: add `index.md` to its address, for example " +
      `${abs(markdownPath("/docs/doctor/"))}.`,
    "",
    ...groups.flatMap((g) => [g, ""]),
  ]
    .join("\n")
    .trimEnd()
    .concat("\n");
}

/** The Markdown path of a docs page, served beside its HTML for AI tools. */
export const markdownPath = (href: string) => `${href}index.md`;

/** One whole docs page as Markdown: title, summary, source link and body. */
export function docMarkdown(p: DocEntry): string {
  return [
    `# ${p.title}`,
    "",
    `> ${p.description}`,
    "",
    `Source: ${abs(p.href)}`,
    `Author: ${site.maker.name} (${site.maker.url})`,
    "",
    pageMarkdown(p.slug),
  ].join("\n");
}

/** /llms-full.txt: every docs page in reading order, then the guides, in Markdown. */
export function llmsFull(): string {
  const pages = [...docPages, ...guidePages].map(docMarkdown);
  return ["# Visor docs", "", INTRO, "", MAKER, "", ...pages.flatMap((p) => ["---", "", p, ""])]
    .join("\n")
    .trimEnd()
    .concat("\n");
}
