import { site } from "@/site.config";

/**
 * File names in the docs say `[VERSION]` until site.config has a version.
 * Then code shows the real one: "v0.1.0-beta.1" becomes
 * `Visor-0.1.0-beta.1-universal.dmg`. Only code (inline and blocks) is
 * filled in; "[VERSION]" in prose, such as supervisord's own version in a
 * badge, stays as it is.
 */
export function withVersion(text: string): string {
  if (!site.version) return text;
  return text.replaceAll("[VERSION]", site.version.replace(/^v/, ""));
}
