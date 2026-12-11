import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Reveal, SplitReveal } from "@/components/Reveal";
import { ShopLink } from "@/components/ShopLink";
import { Disclosure } from "@/components/Disclosure";
import { CtaBand } from "@/components/CtaBand";
import { brands, reels } from "@/lib/content";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = brands.find((x) => x.slug === slug);
  return b ? { title: b.name, description: b.summary, alternates: { canonical: `/collaborations/${b.slug}` } } : {};
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = brands.find((x) => x.slug === slug);
  if (!b) notFound();
  const video = b.slug === "origin-of-oceans" ? reels.find((r) => r.id === "runway") : b.slug === "zero-ad" ? reels.find((r) => r.id === "premiere") : undefined;
  const idx = brands.indexOf(b);
  const next = brands[(idx + 1) % brands.length];

  return (
    <>
      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 pt-32 pb-24 md:grid-cols-12 md:px-10 md:pt-40">
        <div className="md:col-span-5">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden bg-onyx">
              {video ? (
                <video src={video.src} poster={video.poster} controls playsInline className="absolute inset-0 h-full w-full object-cover" aria-label={video.title} />
              ) : (
                <Image src={b.image} alt={b.imageAlt} fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
              )}
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <Link href="/collaborations" className="eyebrow !text-[0.6rem] text-onyx/50 hover:text-onyx">← All collaborations</Link>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="eyebrow border border-onyx/20 px-3 py-1.5 !text-[0.56rem]">{b.category}</span>
            <span className="eyebrow bg-onyx px-3 py-1.5 !text-[0.56rem] text-ivory">{b.relationship}</span>
          </div>
          <SplitReveal as="h1" text={b.name} className="display mt-6 text-[clamp(3rem,7vw,6.5rem)]" />
          <Reveal delay={0.2}>
            <p className="display mt-8 text-2xl italic leading-snug md:text-3xl">{b.summary}</p>
            <div className="mt-8 space-y-4 leading-relaxed text-onyx/70">{b.body.map((p) => <p key={p}>{p}</p>)}</div>
            {b.url ? (
              <ShopLink slug={b.slug} className="btn btn-solid mt-10">{b.cta}</ShopLink>
            ) : (
              <Link href="/portfolio" className="btn btn-solid mt-10">{b.cta}</Link>
            )}
            {b.url && <Disclosure className="mt-8" />}
            {b.note && <p className="mt-4 text-xs leading-relaxed text-onyx/50">{b.note}</p>}
          </Reveal>
        </div>
      </section>

      {b.products && (
        <section className="bg-white">
          <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
            <p className="eyebrow text-champagne-deep">{b.slug === "dialed-moods" ? "From the brand" : "Lesley's picks"}</p>
            <h2 className="display mt-4 text-5xl md:text-6xl">The Selection.</h2>
            <ul className="mt-12 grid gap-px bg-onyx/10 sm:grid-cols-2 lg:grid-cols-3">
              {b.products.map((p, i) => (
                <li key={p.name} className="bg-white">
                  <ShopLink slug={b.slug} item={p.name} className="group flex h-full items-start justify-between gap-6 p-7 transition hover:bg-ivory">
                    <span>
                      <span className="display block text-sm text-champagne-deep">{String(i + 1).padStart(2, "0")}</span>
                      <span className="display mt-2 block text-2xl leading-tight">{p.name}</span>
                      <span className="mt-2 block text-xs uppercase tracking-[0.18em] text-onyx/45">{p.note}</span>
                    </span>
                    <span className="mt-1 transition group-hover:translate-x-1" aria-hidden>→</span>
                  </ShopLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Link href={`/collaborations/${next.slug}`} className="group block border-t border-onyx/10">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-14 md:px-10">
          <span className="eyebrow text-onyx/50">Next</span>
          <span className="display text-4xl transition group-hover:text-champagne-deep md:text-6xl">{next.name} →</span>
        </div>
      </Link>
      <CtaBand />
    </>
  );
}
