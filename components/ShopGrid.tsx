"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { shopCategories, shopItems } from "@/lib/content";
import { ShopLink } from "./ShopLink";

export function ShopGrid() {
  const [cat, setCat] = useState<(typeof shopCategories)[number]>("All");
  const items = cat === "All" ? shopItems : shopItems.filter((i) => i.category === cat);
  const cats = shopCategories.filter((c) => c === "All" || shopItems.some((i) => i.category === c));
  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Shop categories">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`eyebrow border px-4 py-2.5 !text-[0.6rem] transition ${cat === c ? "border-onyx bg-onyx text-ivory" : "border-onyx/20 hover:border-onyx"}`}>
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-1 gap-px bg-onyx/10 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((it) => (
            <motion.div layout key={it.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group flex min-h-[15rem] flex-col justify-between bg-ivory p-7 transition hover:bg-white">
              <div>
                <p className="eyebrow !text-[0.56rem] text-champagne-deep">{it.brand}</p>
                <p className="display mt-4 text-[1.7rem] leading-[1.05]">{it.name}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-onyx/45">{it.note}</p>
              </div>
              <ShopLink slug={it.brandSlug} item={it.name} className="eyebrow mt-8 inline-flex w-fit items-center gap-2 border-b border-onyx/30 pb-1 !text-[0.6rem] transition group-hover:border-champagne group-hover:text-champagne-deep">
                Shop now <span aria-hidden>→</span>
              </ShopLink>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
