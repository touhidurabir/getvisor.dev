import { docMarkdown } from "@/docs/markdown";
import { docPages, findDoc } from "@/docs/nav";

/** /docs/<slug>/index.md: one docs page as Markdown, for AI tools and agents. */
export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return docPages.map((p) => ({ slug: p.slug }));
}

export async function GET(_: Request, { params }: { params: Promise<Params> }) {
  const page = findDoc((await params).slug);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(docMarkdown(page), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
