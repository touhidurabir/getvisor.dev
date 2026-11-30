import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsShell } from "@/components/docs/DocsShell";
import { headings } from "@/docs/content";
import { markdownPath } from "@/docs/markdown";
import { findGuide, guidePages } from "@/docs/nav";
import { JsonLd, docJsonLd } from "@/lib/jsonld";
import { firstPublished, lastModified, pageSources } from "@/lib/lastmod";
import { ogImageFor, shareMetadata } from "@/lib/metadata";
import { site } from "@/site.config";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return guidePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = findGuide((await params).slug);
  if (!page) return {};
  const title = page.metaTitle ?? page.title;
  return {
    title,
    description: page.description,
    ...shareMetadata({
      title: `${title} · Visor`,
      description: page.description,
      path: page.href,
      markdown: markdownPath(page.href),
      article: {
        image: ogImageFor(page.href),
        alt: `${page.title}, a supervisord guide from Visor`,
        published: firstPublished(pageSources.doc(page.slug)),
        modified: lastModified(pageSources.doc(page.slug)),
      },
    }),
  };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = findGuide(slug);
  if (!page) notFound();
  const { default: Content } = await import(`@/docs/content/${slug}.mdx`);
  // Left out when git has no history to date it (see lastmod.ts).
  const updated = lastModified(pageSources.doc(slug));
  const byline = (
    <>
      By{" "}
      <a href={site.maker.url} rel="author">
        {site.maker.name}
      </a>
      , who makes Visor.
      {updated ? (
        <>
          {" "}
          Updated{" "}
          <time dateTime={updated.toISOString()}>
            {updated.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>
          .
        </>
      ) : null}
    </>
  );
  return (
    <DocsShell
      slug={slug}
      crumb="Guides"
      crumbHref="/guides/"
      title={page.title}
      byline={byline}
      toc={headings(slug)}
      guides
    >
      <JsonLd data={docJsonLd(page)} />
      <Content />
    </DocsShell>
  );
}
