import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { HERO_LINE, OG_IMAGE } from "@/lib/metadata";

// The share card, drawn once when the site is built: out/og.png. A route
// handler rather than the opengraph-image convention, because the static
// export writes that one without a .png extension (so no image content type)
// and docs pages that set their own openGraph lose it. src/lib/metadata.ts
// points every page at it.
export const dynamic = "force-static";

export async function GET() {
  // The Pulse mark, the same file as the favicon.
  const svg = await readFile(path.join(process.cwd(), "src", "app", "icon.svg"));
  const mark = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B1119",
          color: "#EAF0F7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser */}
          <img src={mark} width={96} height={96} alt="" />
          <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.02em" }}>Visor</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
            {HERO_LINE}
          </span>
          <span style={{ fontSize: 32, color: "#A9B6C7" }}>
            Free menu-bar app for macOS and Linux. Watch processes, follow logs, fix configs.
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <span style={{ width: 14, height: 14, borderRadius: 7, background: "#7EE0C3" }} />
          <span style={{ color: "#7EE0C3" }}>getvisor.dev</span>
        </div>
      </div>
    ),
    { width: OG_IMAGE.width, height: OG_IMAGE.height },
  );
}
