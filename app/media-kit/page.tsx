import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Reveal, SplitReveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { brands, measurements, services, site } from "@/lib/content";

export const metadata: Metadata = { title: "Media Kit", description: "Lesley's media kit for brands and modeling agencies: bio, digitals, measurements and collaboration opportunities.", alternates: { canonical: "/media-kit" } };

const categories = ["Fashion", "Beauty", "Lifestyle", "Wellness", "Runway", "Behind the scenes"];
const digitals = [
  { src: "/media/photos/comp-headshot.jpg", alt: "Digital: headshot" },
  { src: "/media/photos/comp-profile.jpg", alt: "Digital: profile" },
  { src: "/media/photos/comp-full-length.jpg", alt: "Digital: full length" },
  { src: "/media/photos/comp-pose.jpg", alt: "Digital: pose" },
];
/* Add verified figures from Lesley here, e.g. { label: "Instagram followers", value: "…", asOf: "Dec 2026" } */
const stats: { label: string; value: string; asOf: string }[] = [];

export default function MediaKit() {
  return (
    <>
      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 pt-32 pb-24 md:grid-cols-12 md:px-10 md:pt-40">
        <div className="md:col-span-7">
          <Reveal><p className="eyebrow text-champagne-deep">Media Kit · {new Date().getFullYear()}</p></Reveal>
          <SplitReveal as="h1" text={site.fullName} className="display mt-6 text-[clamp(3.2rem,8vw,8rem)]" />
          <Reveal delay={0.2}>
            <p className="eyebrow mt-6 text-onyx/60">Model · Content Creator · {site.location}</p>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-onyx/75">
              Lesley is a model and fashion, beauty and lifestyle creator. In December 2026 she made her runway debut at The Vicarious Fashion Show during Miami Art Basel, opening for Origin of Oceans. Her content centers on personal style, everyday essentials and little luxuries, shared with warmth and authenticity.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="/media/photos/comp-card.jpg" download="Lesley-Izquierdo-Comp-Card.jpg" className="btn btn-solid">Download Comp Card</a>
              <Link href="/contact" className="btn btn-ghost"><span>Request Full Media Kit</span></Link>
            </div>
          </Reveal>
        </div>
        <Reveal className="md:col-span-4 md:col-start-9">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image src="/media/photos/mosaic-glam-portrait.jpg" alt="Lesley headshot" fill priority sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="bg-onyx text-ivory">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10">
          <p className="eyebrow text-champagne">Measurements</p>
          <dl className="mt-10 grid grid-cols-2 gap-y-10 sm:grid-cols-3 md:grid-cols-6">
            {measurements.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow !text-[0.56rem] text-ivory/45">{m.label}</dt>
                <dd className="display mt-2 text-5xl md:text-6xl">{m.value}</dd>
              </div>
            ))}
            <div>
              <dt className="eyebrow !text-[0.56rem] text-ivory/45">Hair / Eyes</dt>
              <dd className="display mt-2 text-3xl">Brown / Brown</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
        <p className="eyebrow text-champagne-deep">Digitals</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {digitals.map((d, i) => (
            <Reveal key={d.src} delay={i * 0.08} className="relative aspect-[3/4] overflow-hidden bg-white">
              <Image src={d.src} alt={d.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover object-top" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-16 px-5 pb-24 md:grid-cols-3 md:px-10">
        <div>
          <p className="eyebrow text-champagne-deep">Content categories</p>
          <ul className="mt-6 space-y-3">{categories.map((c) => <li key={c} className="display border-b border-onyx/10 pb-3 text-2xl">{c}</li>)}</ul>
        </div>
        <div>
          <p className="eyebrow text-champagne-deep">Brand relationships</p>
          <ul className="mt-6 space-y-3">
            {brands.map((b) => (
              <li key={b.slug} className="flex items-baseline justify-between gap-4 border-b border-onyx/10 pb-3">
                <span className="display text-2xl">{b.name}</span>
                <span className="text-right text-[0.65rem] uppercase tracking-[0.16em] text-onyx/45">{b.relationship}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-champagne-deep">Collaboration opportunities</p>
          <ul className="mt-6 flex flex-wrap gap-2">{services.map((s) => <li key={s} className="border border-onyx/15 px-3 py-2 text-xs">{s}</li>)}</ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
          <p className="eyebrow text-champagne-deep">Audience &amp; performance</p>
          {stats.length ? (
            <dl className="mt-10 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}><dt className="eyebrow !text-[0.56rem] text-onyx/45">{s.label}</dt><dd className="display mt-2 text-5xl">{s.value}</dd><p className="mt-1 text-xs text-onyx/40">As of {s.asOf}</p></div>
              ))}
            </dl>
          ) : (
            <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr] md:items-end">
              <p className="display text-3xl leading-snug md:text-5xl">Verified follower counts, audience demographics, engagement and campaign results are shared on request.</p>
              <Link href="/contact" className="btn btn-solid justify-self-start">Request Statistics</Link>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
