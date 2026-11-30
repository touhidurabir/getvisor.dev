import { searchSections } from "@/docs/content";
import { docPages, guidePages } from "@/docs/nav";
import type { SearchDoc } from "@/docs/search";

/**
 * The search index of the docs and the guides, written to
 * out/docs/search-index.json when the site is built. The search dialog fetches it the first time it opens.
 */
export const dynamic = "force-static";

export function GET() {
  const index: SearchDoc[] = [...docPages, ...guidePages].map((p) => ({
    title: p.title,
    group: p.group,
    href: p.href,
    sections: searchSections(p.slug),
  }));
  return Response.json(index);
}
