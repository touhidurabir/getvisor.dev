import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION } from "@/lib/metadata";

// Written to out/manifest.webmanifest when the site is built. Browsers use it
// for the name and icon when someone adds the site to a home screen.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Visor",
    short_name: "Visor",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#0B1119",
    theme_color: "#0B1119",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
