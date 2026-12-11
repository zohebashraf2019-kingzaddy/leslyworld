import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal, SplitReveal } from "@/components/Reveal";
import { ShopGrid } from "@/components/ShopGrid";
import { ShopTheLook } from "@/components/ShopTheLook";
import { ShopLink } from "@/components/ShopLink";
import { Disclosure } from "@/components/Disclosure";
import { shopBrands } from "@/lib/content";

export const metadata: Metadata = { title: "Shop My Favorites", description: "Shop Lesley's favorite fashion, beauty, wellness and lifestyle picks.", alternates: { canonical: "/shop" } };

export default function Shop() {
  return (
    <>
      <PageHero eyebrow="Shop My Favorites" title="Little Luxuries." intro="Everyday essentials, beauty rituals and wellness finds I keep coming back to." image="/media/photos/white-knit-street-2.jpg" imageAlt="Lesley holding an iced coffee in an all-white look" position="50% 30%" />

      <section className="mx-auto max-w-[1600px] px-5 py-20 md:px-10">
        <Disclosure className="mb-16 max-w-2xl" />
        <div className="grid gap-px bg-onyx/10 md:grid-cols-5">
          {shopBrands.map((b) => (
            <div key={b.slug} className="flex flex-col justify-between gap-8 bg-onyx p-7 text-ivory">
              <div>
                <p className="eyebrow !text-[0.55rem] text-champagne">{b.category}</p>
                <p className="display mt-3 text-3xl leading-tight">{b.name}</p>
              </div>
              <div className="flex flex-col gap-3">
                <ShopLink slug={b.slug} className="eyebrow !text-[0.6rem] text-ivory hover:text-champagne">{b.cta} →</ShopLink>
                <Link href={`/collaborations/${b.slug}`} className="text-xs text-ivory/50 hover:text-ivory">Details</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10">
        <Reveal><p className="eyebrow text-champagne-deep">The Favorites</p></Reveal>
        <SplitReveal text="Shop by category." className="display mb-12 mt-4 text-[clamp(2.6rem,6vw,5rem)]" />
        <ShopGrid />
      </section>

      <section id="looks" className="bg-blush/35">
        <div className="mx-auto max-w-[1600px] px-5 py-28 md:px-10">
          <Reveal><p className="eyebrow text-champagne-deep">Shop My Looks</p></Reveal>
          <SplitReveal text="Tap the look." className="display mb-16 mt-4 text-[clamp(2.6rem,7vw,6rem)]" />
          <ShopTheLook />
        </div>
      </section>
    </>
  );
}
