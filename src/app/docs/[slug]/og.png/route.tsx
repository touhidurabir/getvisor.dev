import { docPages, findDoc } from "@/docs/nav";
import { ogCard } from "@/lib/og";

// Each docs page's share card, with its own title: out/docs/<slug>/og.png.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return docPages.map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const page = findDoc((await params).slug);
  if (!page) return new Response("Not found", { status: 404 });
  return ogCard({ brand: "Visor docs", title: page.title, text: page.summary });
}
