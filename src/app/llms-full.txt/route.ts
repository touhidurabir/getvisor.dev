import { llmsFull } from "@/docs/markdown";

/** /llms-full.txt: every docs page in one Markdown file, for AI tools. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFull(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
