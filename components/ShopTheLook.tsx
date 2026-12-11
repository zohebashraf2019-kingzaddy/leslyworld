"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { looks, brands } from "@/lib/content";
import { ShopLink } from "./ShopLink";

export function ShopTheLook() {
  const [lookIdx, setLookIdx] = useState(0);
  const [spot, setSpot] = useState<number | null>(null);
  const look = looks[lookIdx];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
      <div className="relative mx-auto w-full max-w-[560px]">
        <AnimatePresence mode="wait">
          <motion.div key={look.id} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="relative w-full overflow-hidden" style={{ aspectRatio: `${look.w}/${look.h}` }}>
            <Image src={look.image} alt={look.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            {look.hotspots.map((h, i) => (
              <button
                key={i}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onClick={() => setSpot(spot === i ? null : i)}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                aria-label={h.label}
                aria-expanded={spot === i}
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-ivory/60" />
                <span className={`relative grid h-7 w-7 place-items-center rounded-full border border-onyx/20 text-xs shadow-lg transition ${spot === i ? "bg-champagne text-onyx" : "bg-ivory text-onyx"}`}>+</span>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col">
        <p className="eyebrow text-champagne-deep">Look {String(lookIdx + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}</p>
        <h3 className="display mt-3 text-5xl md:text-6xl">{look.title}</h3>
        <ul className="mt-8 divide-y divide-onyx/10 border-y border-onyx/10">
          {look.hotspots.map((h, i) => {
            const b = h.brandSlug ? brands.find((x) => x.slug === h.brandSlug) : undefined;
            return (
              <li key={i}>
                <button onClick={() => setSpot(i)} className={`flex w-full items-center justify-between gap-4 py-4 text-left transition ${spot === i ? "text-onyx" : "text-onyx/70 hover:text-onyx"}`}>
                  <span className="flex items-center gap-4">
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.6rem] ${spot === i ? "bg-champagne" : "bg-onyx/5"}`}>{i + 1}</span>
                    <span>
                      <span className="block font-medium">{h.label}</span>
                      <span className="block text-xs text-onyx/50">{h.detail}</span>
                    </span>
                  </span>
                  {b?.url && (
                    <ShopLink slug={b.slug} item={h.label} className="eyebrow shrink-0 !text-[0.58rem] text-champagne-deep hover:text-onyx">
                      Shop →
                    </ShopLink>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {looks.map((l, i) => (
            <button key={l.id} onClick={() => { setLookIdx(i); setSpot(null); }} className={`relative h-24 w-[4.5rem] overflow-hidden transition ${i === lookIdx ? "ring-2 ring-champagne ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100"}`} aria-label={`View look: ${l.title}`}>
              <Image src={l.image} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs text-onyx/50">Product links are added once Lesley confirms the exact pieces. Some links are affiliate links.</p>
      </div>
    </div>
  );
}
