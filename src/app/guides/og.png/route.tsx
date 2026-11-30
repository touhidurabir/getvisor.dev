import { ogCard } from "@/lib/og";

// The guides home's share card: out/guides/og.png.
export const dynamic = "force-static";

export function GET() {
  return ogCard({
    brand: "Visor guides",
    title: "supervisord guides",
    text: "Every config option explained, Laravel and Celery setups, and fixes for the errors people search for.",
  });
}
