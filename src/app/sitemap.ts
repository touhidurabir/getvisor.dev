import type { MetadataRoute } from "next";
import { docPages } from "@/docs/nav";
import { site } from "@/site.config";

// Written to out/sitemap.xml when the site is built.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/docs/", ...docPages.map((p) => p.href)];
  return paths.map((p) => ({ url: new URL(p, site.url).toString() }));
}
