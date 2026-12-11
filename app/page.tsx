import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal, SplitReveal } from "@/components/Reveal";
import { ReelGrid } from "@/components/ReelGrid";
import { ShopTheLook } from "@/components/ShopTheLook";
import { CtaBand } from "@/components/CtaBand";
import { Disclosure } from "@/components/Disclosure";
import { Arrow } from "@/components/Icons";
import { brands, milestones, site } from "@/lib/content";

const editorial = [
  { src: "/media/photos/white-knit-street-1.jpg", alt: "Lesley in an all-white knit look", cls: "col-span-6 md:col-span-4 md:row-span-2 aspect-[3/5]" },
  { src: "/media/photos/mosaic-glam-portrait.jpg", alt: "Lesley glam portrait", cls: "col-span-6 md:col-span-4 aspect-[4/5] md:mt-24" },
  { src: "/media/photos/orange-set-lounge.jpg", alt: "Lesley in an orange set", cls: "col-span-12 md:col-span-4 aspect-[4/5]" },
  { src: "/media/photos/pilates-studio.jpg", alt: "Lesley at the Pilates studio", cls: "col-span-6 md:col-span-4 aspect-[4/5]" },
  { src: "/media/photos/comp-headshot.jpg", alt: "Lesley headshot digital", cls: "col-span-6 md:col-span-4 aspect-[4/5] md:-mt-24" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="mx-auto grid max-w-[1600px] gap-14 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-5">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/media/photos/green-tile-editorial.jpg" alt="Lesley in a taupe off-shoulder dress against green tile" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <Reveal><p className="eyebrow text-champagne-deep">About Lesley</p></Reveal>
          <SplitReveal text="More Than a Moment." className="display mt-6 text-[clamp(3.2rem,7vw,7rem)]" />
          <Reveal delay={0.2}>
            <p className="mt-10 text-lg leading-relaxed text-onyx/75 md:text-xl">
              Hi, I&apos;m Lesley — a model and content creator with a passion for fashion, beauty, lifestyle and creative expression. My platform brings together inspiration, personal style and thoughtfully curated discoveries.
            </p>
            <Link href="/about" className="eyebrow mt-10 inline-flex items-center gap-4 border-b border-onyx pb-2 hover:text-champagne-deep">
              Read my story <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-onyx text-ivory">
        <div className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal><p className="eyebrow text-champagne">The beginning of a new chapter</p></Reveal>
              <SplitReveal text="Art Basel, 2026." className="display mt-5 text-[clamp(3rem,8vw,7.5rem)]" />
            </div>
            <Reveal><p className="max-w-sm text-ivory/65">From a self-shot comp card to opening a runway show and her first golden carpet — all in one unforgettable season.</p></Reveal>
          </div>
          <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
            {milestones.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.12}>
                <article>
                  <div className="relative aspect-[3/4] overflow-hidden bg-ivory/5">
                    {m.video ? (
                      <video src={m.video} poster={m.poster} muted loop autoPlay playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" aria-label={m.alt} />
                    ) : (
                      <Image src={m.image!} alt={m.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                    )}
                    <span className="display absolute left-5 top-4 text-6xl text-ivory/90">0{i + 1}</span>
                  </div>
                  <p className="eyebrow mt-6 text-champagne">{m.kicker}</p>
                  <h3 className="display mt-3 text-3xl md:text-4xl">{m.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/65">{m.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow text-champagne-deep">Modeling Portfolio</p></Reveal>
            <SplitReveal text="The Edit." className="display mt-5 text-[clamp(3.5rem,9vw,8rem)]" />
          </div>
          <Reveal>
            <Link href="/portfolio" className="btn btn-solid">View Full Portfolio</Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-12 gap-3 md:gap-6">
          {editorial.map((e, i) => (
            <Reveal key={e.src} delay={(i % 3) * 0.1} className={e.cls}>
              <Link href="/portfolio" className="group relative block h-full w-full overflow-hidden">
                <Image src={e.src} alt={e.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition duration-[1.6s] ease-out group-hover:scale-105" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop my looks */}
      <section className="bg-blush/35">
        <div className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36">
          <Reveal><p className="eyebrow text-champagne-deep">Shop My Looks</p></Reveal>
          <SplitReveal text="Tap the look." className="display mb-16 mt-5 text-[clamp(3.2rem,8vw,7rem)]" />
          <ShopTheLook />
        </div>
      </section>

      {/* Brands */}
      <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow text-champagne-deep">Brands &amp; Shopping</p></Reveal>
            <SplitReveal text="Curated with intention." className="display mt-5 text-[clamp(2.8rem,6vw,5.5rem)]" />
          </div>
          <Reveal><Link href="/shop" className="btn btn-solid">Shop My Favorites</Link></Reveal>
        </div>
        <ul className="border-t border-onyx/15">
          {brands.map((b, i) => (
            <Reveal key={b.slug} delay={i * 0.04}>
              <li className="border-b border-onyx/15">
                <Link href={`/collaborations/${b.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-7 md:grid-cols-[3fr_2fr_1.3fr_auto] md:py-9">
                  <span className="display text-3xl transition group-hover:translate-x-3 group-hover:text-champagne-deep md:text-5xl">{b.name}</span>
                  <span className="hidden text-sm text-onyx/55 md:block">{b.category}</span>
                  <span className="eyebrow hidden !text-[0.58rem] text-onyx/55 md:block">{b.relationship}</span>
                  <span className="transition group-hover:translate-x-1"><Arrow /></span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
        <Disclosure className="mt-10 max-w-2xl" />
      </section>

      {/* Social */}
      <section className="bg-ivory pb-28 md:pb-40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal><p className="eyebrow text-champagne-deep">{site.handle}</p></Reveal>
              <SplitReveal text="In motion." className="display mt-5 text-[clamp(3.2rem,8vw,7rem)]" />
            </div>
            <Reveal>
              <div className="flex flex-wrap gap-3">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><span>Instagram</span></a>
                <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-solid">TikTok</a>
              </div>
            </Reveal>
          </div>
          <ReelGrid limit={4} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
