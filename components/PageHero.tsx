import Image from "next/image";
import { SplitReveal, Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, intro, image, imageAlt, position = "center" }: { eyebrow: string; title: string; intro?: string; image?: string; imageAlt?: string; position?: string }) {
  return (
    <section className={`relative overflow-hidden ${image ? "bg-onyx text-ivory" : ""}`}>
      {image && (
        <>
          <Image src={image} alt={imageAlt ?? ""} fill priority sizes="100vw" className="object-cover opacity-55" style={{ objectPosition: position }} />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/30 to-onyx/40" />
        </>
      )}
      <div className={`relative mx-auto max-w-[1600px] px-5 md:px-10 ${image ? "pt-44 pb-20 md:pt-60 md:pb-28" : "pt-36 pb-12 md:pt-44 md:pb-16"}`}>
        <Reveal><p className={`eyebrow ${image ? "text-champagne" : "text-champagne-deep"}`}>{eyebrow}</p></Reveal>
        <SplitReveal as="h1" text={title} className="display mt-5 text-[clamp(3rem,9vw,8.5rem)]" />
        {intro && (
          <Reveal delay={0.3}>
            <p className={`mt-8 max-w-xl text-base leading-relaxed md:text-lg ${image ? "text-ivory/80" : "text-onyx/70"}`}>{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
