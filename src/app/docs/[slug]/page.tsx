import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/docs/DocsShell";
import { headings } from "@/docs/content";
import { markdownPath } from "@/docs/markdown";
import { docPages, findDoc } from "@/docs/nav";
import { JsonLd, docJsonLd } from "@/lib/jsonld";
import { firstPublished, lastModified, pageSources } from "@/lib/lastmod";
import { ogImageFor, shareMetadata } from "@/lib/metadata";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return docPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = findDoc((await params).slug);
  if (!page) return {};
  const title = page.metaTitle ?? page.title;
  return {
    title,
    description: page.description,
    ...shareMetadata({
      title: `${title} · Visor docs`,
      description: page.description,
      path: page.href,
      markdown: markdownPath(page.href),
      article: {
        image: ogImageFor(page.href),
        alt: `${page.title}, in the Visor docs`,
        published: firstPublished(pageSources.doc(page.slug)),
        modified: lastModified(pageSources.doc(page.slug)),
      },
    }),
  };
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = findDoc(slug);
  if (!page) notFound();
  const { default: Content } = await import(`@/docs/content/${slug}.mdx`);
  return (
    <DocsShell slug={slug} crumb={page.group} title={page.title} toc={headings(slug)}>
      <JsonLd data={docJsonLd(page)} />
      <Content />
    </DocsShell>
  );
}
