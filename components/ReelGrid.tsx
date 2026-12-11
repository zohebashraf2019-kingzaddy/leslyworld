"use client";
import { useState } from "react";
import { reels } from "@/lib/content";
import { Reveal } from "./Reveal";

type Reel = (typeof reels)[number];

function ReelCard({ r, onOpen }: { r: Reel; onOpen: () => void }) {
  return (
    <button onClick={onOpen} className="group relative block aspect-[9/14] w-full overflow-hidden bg-onyx text-left text-ivory" aria-label={`Play ${r.title}`}>
      <video
        src={r.src}
        poster={r.poster}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
        onMouseEnter={(e) => e.currentTarget.play()}
        onMouseLeave={(e) => e.currentTarget.pause()}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-onyx/85 via-transparent to-transparent" />
      <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-ivory/60 text-xs backdrop-blur transition group-hover:bg-ivory group-hover:text-onyx">▶</span>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="eyebrow !text-[0.58rem] text-champagne">{r.tag}</p>
        <p className="display mt-2 text-2xl">{r.title}</p>
        <p className="mt-1 text-xs text-ivory/70">{r.meta}</p>
      </div>
    </button>
  );
}

export function ReelGrid({ limit }: { limit?: number }) {
  const list = limit ? reels.slice(0, limit) : reels;
  const [active, setActive] = useState<Reel | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {list.map((r, i) => (
          <Reveal key={r.id} delay={(i % 4) * 0.08}>
            <ReelCard r={r} onOpen={() => setActive(r)} />
          </Reveal>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-onyx/95 p-4" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <button className="eyebrow absolute right-5 top-5 h-11 text-ivory hover:text-champagne" onClick={() => setActive(null)} autoFocus>Close ✕</button>
          <video src={active.src} poster={active.poster} controls autoPlay playsInline className="max-h-[88vh] max-w-full" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
