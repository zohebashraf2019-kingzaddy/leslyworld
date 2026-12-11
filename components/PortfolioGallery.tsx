"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio, portfolioCategories, type PortfolioCategory } from "@/lib/content";
import { Lightbox } from "./Lightbox";

export function PortfolioGallery() {
  const [cat, setCat] = useState<PortfolioCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (cat === "All" ? portfolio : portfolio.filter((p) => p.categories.includes(cat))), [cat]);
  const cats = (["All", ...portfolioCategories] as const).filter((c) => c === "All" || portfolio.some((p) => p.categories.includes(c)));

  return (
    <div>
      <div className="sticky top-20 z-30 -mx-5 mb-10 overflow-x-auto bg-ivory/90 px-5 py-4 backdrop-blur md:-mx-10 md:px-10" role="tablist" aria-label="Portfolio categories">
        <div className="flex min-w-max gap-6">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`eyebrow border-b pb-1 transition ${cat === c ? "border-onyx text-onyx" : "border-transparent text-onyx/45 hover:text-onyx"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <motion.button
              layout
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: (i % 8) * 0.04 }}
              onClick={() => setOpen(i)}
              className="group relative mb-3 block w-full overflow-hidden bg-onyx/5 text-left md:mb-5"
              aria-label={`Open ${p.caption}`}
            >
              <div className="relative w-full" style={{ aspectRatio: `${p.w}/${p.h}` }}>
                {p.type === "image" ? (
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw" className="object-cover transition duration-[1.4s] ease-out group-hover:scale-105" />
                ) : (
                  <video src={p.src} poster={p.poster} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" onMouseEnter={(e) => e.currentTarget.play()} onMouseLeave={(e) => e.currentTarget.pause()} />
                )}
              </div>
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-onyx/70 via-transparent to-transparent p-4 text-ivory opacity-0 transition duration-500 group-hover:opacity-100">
                <p className="eyebrow !text-[0.58rem] text-champagne">{p.categories[0]}{p.type === "video" ? " · Film" : ""}</p>
                <p className="display mt-1 text-lg italic">{p.caption}</p>
              </div>
              {p.type === "video" && <span className="eyebrow absolute left-3 top-3 bg-onyx/60 px-2 py-1 !text-[0.55rem] text-ivory">▶ Film</span>}
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
