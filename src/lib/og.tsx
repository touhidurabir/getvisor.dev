import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { OG_IMAGE } from "./metadata";

// Share cards (1200 × 630), drawn at build time by the og.png routes. The
// colours are the dark theme's tokens from src/styles/tokens.css, written out
// because next/og can't read CSS variables.
const PAPER = "#0B1119";
const INK = "#EAF0F7";
const INK2 = "#A9B6C7";
const ACCENT = "#7EE0C3";
const LINE = "#243246";

async function dataUrl(file: string, type: string): Promise<string> {
  const bytes = await readFile(path.join(process.cwd(), file));
  return `data:${type};base64,${bytes.toString("base64")}`;
}

type Card = {
  /** Beside the mark: "Visor", or "Visor docs" on a docs page. */
  brand: string;
  title: string;
  text: string;
  /** Show the real popover on the right (the home card). */
  popover?: boolean;
};

export async function ogCard({ brand, title, text, popover }: Card): Promise<ImageResponse> {
  const mark = await dataUrl("src/app/icon.svg", "image/svg+xml");
  const shot = popover ? await dataUrl("src/app/og.png/popover-dark.png", "image/png") : null;

  return new ImageResponse(
    (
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
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser */}
            <img src={mark} width={72} height={72} alt="" />
            <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.02em" }}>{brand}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <span
              style={{
                fontSize: title.length > 40 ? 54 : 64,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              {title}
            </span>
            <span style={{ fontSize: 28, lineHeight: 1.35, color: INK2 }}>{text}</span>
          </div>
          <span style={{ fontSize: 26, color: ACCENT }}>getvisor.dev</span>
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
    { width: OG_IMAGE.width, height: OG_IMAGE.height },
  );
}
