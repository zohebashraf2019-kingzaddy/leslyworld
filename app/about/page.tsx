import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal, SplitReveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { milestones, runwayCredits } from "@/lib/content";

export const metadata: Metadata = { title: "About Me", description: "Meet Lesley — model and fashion, beauty & lifestyle creator based in South Florida.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Me" title="More Than a Moment." image="/media/photos/green-tile-editorial.jpg" imageAlt="Lesley portrait" position="50% 20%" />

      <section className="mx-auto grid max-w-[1600px] gap-16 px-5 py-28 md:grid-cols-12 md:px-10 md:py-36">
        <div className="md:col-span-6">
          <Reveal>
            <p className="display text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.15]">
              Hi, I&apos;m Lesley, a model and content creator with a passion for fashion, beauty, lifestyle and creative expression.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-onyx/75">
              <p>My platform brings together inspiration, personal style and thoughtfully curated discoveries.</p>
              <p>Through creative content and meaningful brand relationships, I aim to connect with audiences and bring new ideas to life.</p>
              <p>Based in South Florida, I share the everyday essentials and little luxuries I love, along with the moments behind them.</p>
            </div>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8">
          <Reveal className="relative aspect-[3/5]"><Image src="/media/photos/white-knit-street-3.jpg" alt="Lesley mid-stride in an all-white look" fill sizes="25vw" className="object-cover" /></Reveal>
          <Reveal delay={0.15} className="relative mt-16 aspect-[3/5]"><Image src="/media/photos/mosaic-glam-portrait.jpg" alt="Lesley glam portrait" fill sizes="25vw" className="object-cover" /></Reveal>
        </div>
      </section>

      <section className="bg-onyx text-ivory">
        <div className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36">
          <Reveal><p className="eyebrow text-champagne">The journey so far</p></Reveal>
          <SplitReveal text="Courage, and the audacity to try." className="display mt-5 max-w-5xl text-[clamp(2.8rem,7vw,6.5rem)]" />
          <div className="mt-20 space-y-24 md:space-y-36">
            {milestones.map((m, i) => (
              <div key={m.id} className={`grid items-center gap-10 md:grid-cols-2 md:gap-20 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Reveal>
                  <div className="relative mx-auto max-w-md">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      {m.video ? (
                        <video src={m.video} poster={m.poster} controls playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" aria-label={m.alt} />
                      ) : (
                        <Image src={m.image!} alt={m.alt} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
                      )}
                    </div>
                    {m.inset && (
                      <figure className="absolute -bottom-10 -right-4 w-[38%] border-4 border-onyx shadow-2xl md:-right-16">
                        <div className="relative aspect-[3/4]">
                          <Image src={m.inset.src} alt={m.inset.alt} fill sizes="200px" className="object-cover" />
                        </div>
                        <figcaption className="eyebrow bg-onyx px-2 pt-2 !text-[0.55rem] text-champagne">{m.inset.label}</figcaption>
                      </figure>
                    )}
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <p className="display text-8xl text-champagne/40">0{i + 1}</p>
                  <p className="eyebrow mt-4 text-champagne">{m.kicker}</p>
                  <h2 className="display mt-4 text-4xl md:text-6xl">{m.title}</h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">{m.body}</p>
                </Reveal>
              </div>
            ))}
          </div>

          <div className="mt-32 border-t border-ivory/15 pt-12">
            <p className="eyebrow text-champagne">Runway debut credits</p>
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {runwayCredits.map((c) => (
                <div key={c.role}>
                  <dt className="eyebrow !text-[0.56rem] text-ivory/45">{c.role}</dt>
                  <dd className="display mt-2 text-xl"><a href={c.href} target="_blank" rel="noopener noreferrer" className="link-underline">{c.name}</a></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
