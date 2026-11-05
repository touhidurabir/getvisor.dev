import { isValidElement, type ReactNode } from "react";

/**
 * Heading ids. One function makes them for both the rendered headings (from
 * their React children) and the "On this page" rail and the search index
 * (from the .mdx source), so the links always match.
 *
 * "If supervisord isn’t installed" -> "if-supervisord-isnt-installed".
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The plain text of some React children, for a heading's id. */
export function textOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}
