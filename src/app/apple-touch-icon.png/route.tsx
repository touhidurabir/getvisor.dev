import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// The home-screen icon: the Pulse mark on the site’s dark background, drawn
// at build time to out/apple-touch-icon.png (a route handler, so the file
// keeps its .png extension). iOS rounds the corners itself.
export const dynamic = "force-static";

export async function GET() {
  const svg = await readFile(path.join(process.cwd(), "src", "app", "icon.svg"));
  const mark = `data:image/svg+xml;base64,${svg.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B1119",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a browser */}
        <img src={mark} width={144} height={144} alt="" />
      </div>
    ),
    { width: 180, height: 180 },
  );
}
