"use client";
import Image from "next/image";
import { useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { MediaItem } from "@/lib/content";

export function Lightbox({ items, index, onClose, onIndex }: { items: MediaItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const go = useCallback((d: number) => index !== null && onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [index, go, onClose]);

  const item = index !== null ? items[index] : null;
  return (
    <AnimatePresence>
      {item && (
        <motion.div className="fixed inset-0 z-[70] flex flex-col bg-onyx/97 text-ivory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={item.caption}>
          <div className="flex h-16 items-center justify-between px-5 md:px-10">
            <p className="eyebrow text-ivory/60">{(index ?? 0) + 1} / {items.length}</p>
            <button onClick={onClose} className="eyebrow h-11 px-2 hover:text-champagne" autoFocus>Close ✕</button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-14 md:px-24" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.div key={item.id} className="relative h-full max-h-[78vh] w-full" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} onClick={(e) => e.stopPropagation()}>
                {item.type === "image" ? (
                  <Image src={item.src} alt={item.alt} fill sizes="90vw" className="object-contain" />
                ) : (
                  <video src={item.src} poster={item.poster} controls autoPlay playsInline className="mx-auto h-full max-w-full object-contain" />
                )}
              </motion.div>
            </AnimatePresence>
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center text-2xl hover:text-champagne md:left-6" aria-label="Previous">←</button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center text-2xl hover:text-champagne md:right-6" aria-label="Next">→</button>
          </div>
          <p className="display px-5 py-6 text-center text-lg italic md:text-2xl">{item.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
