import { site } from "@/site.config";

/**
 * /.well-known/security.txt (RFC 9116): where to report a security problem.
 * Expires is a year from the build, so each deploy renews it.
 */
export const dynamic = "force-static";

const YEAR_MS = 365 * 24 * 60 * 60 * 1000;

export function GET() {
  const expires = new Date(Date.now() + YEAR_MS);
  expires.setUTCHours(0, 0, 0, 0);
  const body = [
    "Contact: https://github.com/touhidurabir/visor/security/advisories/new",
    "Policy: https://github.com/touhidurabir/visor/security/policy",
    `Expires: ${expires.toISOString()}`,
    "Preferred-Languages: en",
    `Canonical: ${new URL("/.well-known/security.txt", site.url)}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
