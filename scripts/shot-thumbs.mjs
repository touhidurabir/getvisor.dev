// Makes the small copies of the docs screenshots that the docs home's cards
// show: public/docs/shots/thumbs/<name>-<theme>.webp. The cards are about
// 340 px wide, so the full 2× shots (2560 px) would be 8 times too big.
//
// Run it after retaking the screenshots: `npm run shots:thumbs`.
// Needs cwebp (libwebp): `brew install webp` or `apt install webp`.

import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";

const SHOTS = path.join(process.cwd(), "public", "docs", "shots");
const THUMBS = path.join(SHOTS, "thumbs");
// 2× the widest the cards show them: wide windows ~340 px, the popover ~190 px.
const WIDE = 720;
const NARROW = 400;

mkdirSync(THUMBS, { recursive: true });

for (const file of readdirSync(SHOTS).filter((f) => f.endsWith(".webp"))) {
  const src = path.join(SHOTS, file);
  const out = path.join(THUMBS, file);
  // Portrait shots (the popover) are shown narrower.
  const [w, h] = execFileSync("webpinfo", [src], { encoding: "utf8" })
    .match(/Width: (\d+)\s+Height: (\d+)/)
    .slice(1)
    .map(Number);
  const width = h > w ? NARROW : WIDE;
  execFileSync("cwebp", ["-quiet", "-q", "82", "-m", "6", "-resize", String(width), "0", src, "-o", out]);
  console.log(`${file}: ${w}×${h} -> ${width} wide`);
}
