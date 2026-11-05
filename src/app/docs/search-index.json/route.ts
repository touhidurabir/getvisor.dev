import { searchSections } from "@/docs/content";
import { docPages } from "@/docs/nav";
import type { SearchDoc } from "@/docs/search";

/**
 * The docs search index, written to out/docs/search-index.json when the site
 * is built. The search dialog fetches it the first time it opens.
 */
export const dynamic = "force-static";

export function GET() {
  const index: SearchDoc[] = docPages.map((p) => ({
    title: p.title,
    group: p.group,
    href: p.href,
    sections: searchSections(p.slug),
  }));
  return Response.json(index);
}
