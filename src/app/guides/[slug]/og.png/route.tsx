import { findGuide, guidePages } from "@/docs/nav";
import { ogCard } from "@/lib/og";

// Each guide's share card, with its own title: out/guides/<slug>/og.png.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return guidePages.map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const page = findGuide((await params).slug);
  if (!page) return new Response("Not found", { status: 404 });
  return ogCard({
    brand: "Visor guides",
    title: page.title,
    text: page.summary,
    cover: `public/images/guides/${page.slug}.jpg`,
  });
}
