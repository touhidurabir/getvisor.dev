import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

/** The built site. The tests read it directly and through the server. */
export const OUT = path.join(process.cwd(), "out");

function requireBuild() {
  if (!existsSync(path.join(OUT, "sitemap.xml"))) {
    throw new Error("out/ has no build. Run `npm run build` first, or use `npm test`, which builds.");
  }
}

/** Every route in the sitemap, as a path ("/", "/docs/", ...). */
export function routes(): string[] {
  requireBuild();
  const xml = readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (paths.length === 0) throw new Error("sitemap.xml lists no routes");
  return paths;
}

/** Every HTML file in out/, as absolute paths. */
export function htmlFiles(dir = OUT): string[] {
  requireBuild();
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}
