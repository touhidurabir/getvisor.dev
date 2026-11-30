import { docMarkdown } from "@/docs/markdown";
import { findGuide, guidePages } from "@/docs/nav";

/** /guides/<slug>/index.md: one guide as Markdown, for AI tools and agents. */
export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return guidePages.map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<Params> }) {
  const page = findGuide((await params).slug);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(docMarkdown(page), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
