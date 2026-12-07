import { ogCard } from "@/lib/og";

// The home share card, drawn once when the site is built: out/og.png. A route
// handler rather than the opengraph-image convention, because the static
// export writes that one without a .png extension (so no image content type).
// popover-dark.png beside this file is the dark popover screenshot as a PNG
// (next/og can't draw WebP); remake it with sips when the popover is retaken.
export const dynamic = "force-static";

export function GET() {
  return ogCard({
    brand: "Visor",
    title: "A supervisord GUI for macOS and Linux",
    text: "Processes, logs and configs on your computer, your servers or both. Free and open source.",
    popover: true,
  });
}
