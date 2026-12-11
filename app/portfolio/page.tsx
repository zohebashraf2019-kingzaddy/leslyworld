import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Modeling Portfolio", description: "Fashion, editorial, beauty, lifestyle, commercial and runway work by Lesley.", alternates: { canonical: "/portfolio" } };

export default function Portfolio() {
  return (
    <>
      <PageHero eyebrow="Modeling Portfolio" title="The Portfolio." intro="Fashion, editorial, beauty and lifestyle — plus the runway and the moments behind the scenes. Select any image to view it full screen." />
      <section className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10 md:pb-36">
        <PortfolioGallery />
      </section>
      <CtaBand />
    </>
  );
}
