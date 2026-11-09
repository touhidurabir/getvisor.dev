// Checks the text/background token pairs in src/styles/tokens.css against
// WCAG AA (4.5:1 for text, 3:1 for large text and UI). Exits 1 on a failure.
// Usage: node scripts/check-contrast.mjs
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");

function block(selector) {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`missing ${selector}`);
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  const vars = {};
  for (const m of css.slice(open + 1, close).matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

function rgba(value) {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const fn = value.match(/^rgba?\(([^)]+)\)$/);
  if (fn) {
    const [r, g, b, a = "1"] = fn[1].split(",").map((s) => s.trim());
    return [Number(r), Number(g), Number(b), Number(a)];
  }
  throw new Error(`can't read colour ${value}`);
}

// Paints a translucent colour over an opaque one.
function over(top, under) {
  const [r, g, b, a] = top;
  return [r * a + under[0] * (1 - a), g * a + under[1] * (1 - a), b * a + under[2] * (1 - a), 1];
}

function luminance([r, g, b]) {
  const lin = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

// [foreground, background (may be "soft-over-surface"), minimum, what]
const pairs = [
  ["ink", "bg", 4.5, "body text"],
  ["ink2", "bg", 4.5, "secondary text"],
  ["ink3", "bg", 4.5, "muted text, eyebrows"],
  ["accent", "bg", 4.5, "section numbers, link hover"],
  ["ink", "surface", 4.5, "card text"],
  ["ink2", "surface", 4.5, "card body"],
  ["ink3", "surface", 4.5, "card meta"],
  ["accent", "surface", 4.5, "accent on cards"],
  ["ok", "surface", 4.5, "Done / Running"],
  ["bad", "surface", 4.5, "Fatal / errors"],
  ["bad", "bad-soft/surface", 4.5, "error text on the error tint"],
  ["ink", "bad-soft/surface", 4.5, "names on the error tint"],
  ["ink2", "bad-soft/surface", 4.5, "explanations on the error tint"],
  ["ink", "raised", 4.5, "text on raised panels"],
  ["ink2", "raised", 4.5, "secondary on raised panels"],
  ["ink3", "raised", 4.5, "muted on raised panels"],
  ["accent-ink", "accent", 4.5, "primary button label"],
  ["code-ink", "code", 4.5, "code blocks"],
  ["accent", "bg", 3, "focus ring (UI)"],
];

function resolve(vars, name) {
  if (name.includes("/")) {
    const [top, under] = name.split("/");
    return over(rgba(vars[top]), rgba(vars[under]));
  }
  return rgba(vars[name]);
}

const dark = block(":root {");
const light = { ...dark, ...block(':root[data-theme="light"]') };
// Fixed colours: the closing call-to-action card is dark in both themes.
const fixed = { glass: "#16202E", ink: "#EAF0F7", ink2: "#A9B6C7", accent: "#7EE0C3", "accent-ink": "#06261C" };

let failed = 0;
for (const [theme, vars, list] of [
  ["dark", dark, pairs],
  ["light", light, pairs],
  ["cta card (both)", fixed, [["ink", "glass", 4.5, "heading"], ["ink2", "glass", 4.5, "text"], ["accent-ink", "accent", 4.5, "button"]]],
]) {
  console.log(`\n${theme}`);
  for (const [fg, bg, min, what] of list) {
    const r = ratio(resolve(vars, fg), resolve(vars, bg));
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`  ${ok ? "ok  " : "FAIL"} ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}  ${what}`);
  }
}
if (failed) {
  console.error(`\n${failed} pair(s) below the minimum.`);
  process.exit(1);
}
console.log("\nAll pairs pass.");
