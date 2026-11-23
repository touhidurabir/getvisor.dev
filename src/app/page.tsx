import type { Metadata } from "next";
import { AiTools } from "@/components/landing/AiTools";
import { ComingNext } from "@/components/landing/ComingNext";
import { Doctor } from "@/components/landing/Doctor";
import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Platforms } from "@/components/landing/Platforms";
import { Servers } from "@/components/landing/Servers";
import { JsonLd, homeJsonLd } from "@/lib/jsonld";
import { SITE_DESCRIPTION, SITE_TITLE, shareMetadata } from "@/lib/metadata";

export const metadata: Metadata = shareMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

/** The page reads as questions a supervisorctl user asks, each answered with a real screen. */
export default function Home() {
  return (
    <main id="main">
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Features />
      <Servers />
      <Doctor />
      <AiTools />
      <ComingNext />
      <Faq />
      <Platforms />
    </main>
  );
}
