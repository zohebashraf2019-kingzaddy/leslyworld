import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ReelGrid } from "@/components/ReelGrid";
import { CtaBand } from "@/components/CtaBand";
import { InstagramIcon, TikTokIcon } from "@/components/Icons";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Social Content", description: "Runway, beauty, lifestyle and behind-the-scenes videos from Lesley.", alternates: { canonical: "/social" } };

export default function Social() {
  return (
    <>
      <PageHero eyebrow={`Social Content · ${site.handle}`} title="In Motion." intro="Runway moments, glam, lifestyle and everything behind the scenes. Tap any video to watch with sound." />
      <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <div className="mb-14 grid gap-px bg-onyx/10 md:grid-cols-2">
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between bg-onyx p-8 text-ivory md:p-12">
            <span>
              <span className="eyebrow text-champagne">Instagram</span>
              <span className="display mt-3 block text-4xl md:text-5xl">{site.handle}</span>
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-ivory/30 transition group-hover:bg-ivory group-hover:text-onyx"><InstagramIcon size={22} /></span>
          </a>
          <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between bg-blush p-8 md:p-12">
            <span>
              <span className="eyebrow text-onyx/60">TikTok</span>
              <span className="display mt-3 block text-4xl md:text-5xl">{site.handle}</span>
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-onyx/30 transition group-hover:bg-onyx group-hover:text-ivory"><TikTokIcon size={22} /></span>
          </a>
        </div>
        <ReelGrid />
      </section>
      <CtaBand />
    </>
  );
}
