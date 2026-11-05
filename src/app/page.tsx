import { ClosingCta } from "@/components/landing/ClosingCta";
import { ComingNext } from "@/components/landing/ComingNext";
import { Doctor } from "@/components/landing/Doctor";
import { Explain } from "@/components/landing/Explain";
import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Platforms } from "@/components/landing/Platforms";
import { TrustStrip } from "@/components/landing/TrustStrip";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <TrustStrip />
      <Features />
      <Explain />
      <Doctor />
      <Platforms />
      <ComingNext />
      <Faq />
      <ClosingCta />
    </main>
  );
}
