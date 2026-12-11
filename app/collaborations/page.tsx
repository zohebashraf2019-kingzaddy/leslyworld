import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { CtaBand } from "@/components/CtaBand";
import { brands } from "@/lib/content";

export const metadata: Metadata = { title: "Brand Collaborations", description: "Brands, creator programs, runway shows and appearances featuring Lesley.", alternates: { canonical: "/collaborations" } };

const legend: Record<string, string> = {
  "Creator program": "Lesley has a creator profile with the brand.",
  "Affiliate link": "Purchases through Lesley's link may earn her a commission.",
  Storefront: "A curated shop of Lesley's recommendations.",
  "Product recommendation": "A product or brand Lesley recommends.",
  "Runway / show": "Walked a runway show for the brand.",
  Appearance: "Attended an event.",
};

export default function Collaborations() {
  return (
    <>
      <PageHero eyebrow="Brand Collaborations" title="Brands & Moments." intro="Every relationship is labeled for what it is — creator program, affiliate link, recommendation, runway or appearance — so you always know how Lesley works with a brand." />
      <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10">
        <div className="grid gap-px bg-onyx/10 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 3) * 0.08} className="bg-ivory">
              <Link href={`/collaborations/${b.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={b.image} alt={b.imageAlt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover grayscale-[35%] transition duration-[1.4s] group-hover:scale-105 group-hover:grayscale-0" />
                  <span className="eyebrow absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 !text-[0.55rem]">{b.relationship}</span>
                </div>
                <div className="p-7">
                  <p className="eyebrow !text-[0.56rem] text-champagne-deep">{b.category}</p>
                  <h2 className="display mt-3 text-4xl">{b.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-onyx/65">{b.summary}</p>
                  <p className="eyebrow mt-6 !text-[0.6rem] group-hover:text-champagne-deep">Discover →</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-champagne-deep">How to read the labels</p>
            <dl className="mt-6 space-y-3 text-sm">
              {Object.entries(legend).map(([k, v]) => (
                <div key={k} className="flex gap-4"><dt className="w-48 shrink-0 font-semibold">{k}</dt><dd className="text-onyx/65">{v}</dd></div>
              ))}
            </dl>
          </div>
          <Disclosure className="self-end" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
