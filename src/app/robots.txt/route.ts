import { site } from "@/site.config";

/**
 * /robots.txt. Every crawler, search engines and AI tools alike, may read the
 * whole site. Content-Signal (contentsignals.org) says the pages may appear in
 * search results and be quoted in AI answers; it states no preference on AI
 * training. It is a route, not robots.ts, because Next can't write that line.
 */
export const dynamic = "force-static";

export function GET() {
  const body = [
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes",
    "Allow: /",
    "",
    `Sitemap: ${new URL("/sitemap.xml", site.url)}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
