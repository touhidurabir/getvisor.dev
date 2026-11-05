import type { MetadataRoute } from "next";
import { site } from "@/site.config";

// Written to out/robots.txt when the site is built.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
