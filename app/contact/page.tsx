import Image from "next/image";
import type { Metadata } from "next";
import { Reveal, SplitReveal } from "@/components/Reveal";
import { InquiryForm } from "@/components/InquiryForm";
import { InstagramIcon, TikTokIcon } from "@/components/Icons";
import { services, site } from "@/lib/content";

export const metadata: Metadata = { title: "Work With Me", description: "Business inquiries for modeling, brand campaigns, UGC, sponsored content and appearances with Lesley.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <section className="mx-auto grid max-w-[1600px] gap-16 px-5 pt-32 pb-28 md:px-10 md:pt-40 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <Reveal><p className="eyebrow text-champagne-deep">Work With Me</p></Reveal>
        <SplitReveal as="h1" text="Let's Collaborate." className="display mt-6 text-[clamp(3.2rem,7vw,6.5rem)]" />
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-onyx/70">
            For brands, agencies, photographers and creative partners. Share a few details and I&apos;ll get back to you.
          </p>
          <div className="relative mt-10 hidden aspect-[4/5] max-w-sm overflow-hidden lg:block">
            <Image src="/media/photos/orange-set-lounge.jpg" alt="Lesley in an orange set" fill sizes="30vw" className="object-cover" />
          </div>
          <div className="mt-10">
            <p className="eyebrow !text-[0.6rem] text-onyx/50">I work on</p>
            <p className="mt-3 text-sm leading-relaxed text-onyx/70">{services.join(" · ")}</p>
          </div>
          <div className="mt-10 flex gap-3">
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4" aria-label="Instagram"><span className="flex items-center gap-2"><InstagramIcon /> Instagram</span></a>
            <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4" aria-label="TikTok"><span className="flex items-center gap-2"><TikTokIcon /> TikTok</span></a>
          </div>
        </Reveal>
      </aside>
      <div className="lg:col-span-7 lg:col-start-6 lg:pt-6">
        <Reveal delay={0.15}><InquiryForm /></Reveal>
      </div>
    </section>
  );
}
