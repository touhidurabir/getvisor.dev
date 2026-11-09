import { llmsIndex } from "@/docs/markdown";

/** /llms.txt (llmstxt.org): what Visor is and a map of the docs, for AI tools. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsIndex(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
