import { site } from "@/site.config";

/**
 * `[VERSION]` in the docs' code becomes the version from site.config:
 * "v1.1.0" turns `Visor-[VERSION]-universal.dmg` into
 * `Visor-1.1.0-universal.dmg`. Only code (inline and blocks) is
 * filled in; "[VERSION]" in prose, such as supervisord's own version in a
 * badge, stays as it is.
 */
export function withVersion(text: string): string {
  if (!site.version) return text;
  return text.replaceAll("[VERSION]", site.version.replace(/^v/, ""));
}
