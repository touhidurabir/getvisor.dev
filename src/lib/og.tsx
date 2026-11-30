import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/site.config";
import { OG_IMAGE } from "./metadata";

// Share cards (1200 × 630), drawn at build time by the og.png routes. The
// colours are the dark theme's tokens from src/styles/tokens.css, written out
// because next/og can't read CSS variables.
const PAPER = "#0B1119";
const RAISED = "#111925";
const INK = "#EAF0F7";
const INK2 = "#A9B6C7";
const INK3 = "#8D9BAE";
const ACCENT = "#7EE0C3";
const LINE = "#243246";

const read = (file: string) => readFile(path.join(process.cwd(), file));

async function dataUrl(file: string, type: string): Promise<string> {
  return `data:${type};base64,${(await read(file)).toString("base64")}`;
}

// The site's own fonts, as TTF files: next/og can't read the woff2 the pages use.
// The licences (SIL OFL 1.1) are beside them in src/lib/og-fonts/.
const FONT_DIR = "src/lib/og-fonts";
let fonts: Promise<NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"]> | undefined;
function loadFonts() {
  fonts ??= Promise.all([
    read(`${FONT_DIR}/BricolageGrotesque-Bold.ttf`),
    read(`${FONT_DIR}/Inter-Regular.ttf`),
    read(`${FONT_DIR}/Inter-SemiBold.ttf`),
    read(`${FONT_DIR}/JetBrainsMono-Regular.ttf`),
  ]).then(([display, body, bodyBold, mono]) => [
    { name: "Bricolage Grotesque", data: display, weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: body, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: bodyBold, weight: 600 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ]);
  return fonts;
}

type Card = {
  /** Beside the mark: "Visor", or "Visor docs" on a docs page. */
  brand: string;
  title: string;
  text: string;
  /** Show the real popover on the right (the home card). */
  popover?: boolean;
  /** A guide: these lines of config or terminal on the right, and the author at the bottom. */
  code?: string[];
};

/** One line of the guide panel: sections and keys in the accent, prompts dimmed. */
function CodeLine({ line }: { line: string }) {
  if (line.startsWith("$ ")) {
    return (
      <div style={{ display: "flex" }}>
        <span style={{ color: INK3 }}>$&nbsp;</span>
        <span style={{ color: INK }}>{line.slice(2)}</span>
      </div>
    );
  }
  if (line.startsWith("[")) return <div style={{ display: "flex", color: ACCENT }}>{line}</div>;
  const eq = line.indexOf("=");
  if (eq > 0) {
    return (
      <div style={{ display: "flex" }}>
        <span style={{ color: ACCENT }}>{line.slice(0, eq + 1)}</span>
        <span style={{ color: INK }}>{line.slice(eq + 1)}</span>
      </div>
    );
  }
  return <div style={{ display: "flex", color: INK2 }}>{line}</div>;
}

function Panel({ lines }: { lines: string[] }) {
  return (
    <div
      style={{
        width: 480,
        display: "flex",
        flexDirection: "column",
        background: RAISED,
        border: `2px solid ${LINE}`,
        borderRadius: 18,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", gap: 10, padding: "16px 22px", borderBottom: `2px solid ${LINE}` }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: LINE }} />
        ))}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          padding: "22px 24px 26px",
          fontFamily: "JetBrains Mono",
          fontSize: 21,
          lineHeight: 1.3,
          whiteSpace: "pre",
        }}
      >
        {lines.map((line, i) => (
          <CodeLine key={i} line={line} />
        ))}
      </div>
    </div>
  );
}

export async function ogCard({ brand, title, text, popover, code }: Card): Promise<ImageResponse> {
  const mark = await dataUrl("src/app/icon.svg", "image/svg+xml");
  const shot = popover ? await dataUrl("src/app/og.png/popover-dark.png", "image/png") : null;
  const author = code ? await dataUrl("src/lib/og-author.jpg", "image/jpeg") : null;
  const long = title.length > 40;

  const brandRow = (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser */}
      <img src={mark} width={code ? 60 : 72} height={code ? 60 : 72} alt="" />
      <span
        style={{
          fontFamily: "Bricolage Grotesque",
          fontSize: code ? 38 : 44,
          fontWeight: 700,
          letterSpacing: "-0.02em",
        }}
      >
        {brand}
      </span>
    </div>
  );

  const heading = (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <span
        style={{
          fontFamily: "Bricolage Grotesque",
          fontSize: code ? (long ? 50 : 58) : long ? 56 : 66,
          fontWeight: 700,
          lineHeight: 1.06,
          letterSpacing: "-0.03em",
        }}
      >
        {title}
      </span>
      <span style={{ fontSize: code ? 25 : 28, lineHeight: 1.35, color: INK2 }}>{text}</span>
    </div>
  );

  const domain = <span style={{ fontSize: 26, color: ACCENT }}>getvisor.dev</span>;

  return new ImageResponse(
    code && author ? (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 64px",
          background: PAPER,
          color: INK,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {brandRow}
          {domain}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          <div style={{ flex: 1, display: "flex" }}>{heading}</div>
          <Panel lines={code} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser */}
          <img
            src={author}
            width={52}
            height={52}
            alt=""
            style={{ borderRadius: 26, border: `2px solid ${LINE}` }}
          />
          <span style={{ fontSize: 24, fontWeight: 600 }}>{site.maker.name}</span>
          <span style={{ fontSize: 24, color: INK3 }}>·</span>
          <span style={{ fontSize: 24, color: INK2 }}>{site.maker.role}</span>
        </div>
      </div>
    ) : (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "64px 72px",
          background: PAPER,
          color: INK,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {brandRow}
          {heading}
          {domain}
        </div>
        {shot && (
          // eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser
          <img
            src={shot}
            width={322}
            height={500}
            alt=""
            style={{ borderRadius: 18, border: `2px solid ${LINE}` }}
          />
        )}
      </div>
    ),
    { width: OG_IMAGE.width, height: OG_IMAGE.height, fonts: await loadFonts() },
  );
}
