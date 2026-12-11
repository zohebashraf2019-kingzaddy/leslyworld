import Image from "next/image";
import Link from "next/link";
import { SplitReveal, Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="grain relative overflow-hidden bg-onyx text-ivory">
      <Image src="/media/photos/mosaic-glam-sunglasses.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_25%] opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/70 to-onyx/30" />
      <div className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
        <Reveal><p className="eyebrow text-champagne">Brands · Agencies · Photographers</p></Reveal>
        <SplitReveal text="Let's create something unforgettable." className="display mt-6 max-w-4xl text-[clamp(2.8rem,7vw,6.5rem)]" />
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-ivory text-onyx border-ivory hover:bg-champagne hover:border-champagne">Work With Me</Link>
            <Link href="/media-kit" className="btn btn-light">View Media Kit</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
