import type { MetadataRoute } from "next";
import { docPages, guidePages } from "@/docs/nav";
import { lastModified, pageSources } from "@/lib/lastmod";
import { site } from "@/site.config";

// Written to out/sitemap.xml when the site is built.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", sources: pageSources.home },
    { path: "/docs/", sources: pageSources.docsHome },
    ...docPages.map((p) => ({ path: p.href, sources: pageSources.doc(p.slug) })),
    { path: "/guides/", sources: pageSources.guidesHome },
    ...guidePages.map((p) => ({ path: p.href, sources: pageSources.doc(p.slug) })),
  ];
  return pages.map(({ path, sources }) => {
    const lastModifiedDate = lastModified(sources);
    return {
      url: new URL(path, site.url).toString(),
      ...(lastModifiedDate ? { lastModified: lastModifiedDate } : {}),
    };
  });
}
