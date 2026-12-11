"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { site } from "@/lib/content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const ease = [0.2, 0.7, 0.2, 1] as const;

  return (
    <section ref={ref} className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-onyx text-ivory">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover object-[50%_14%]"
          src="/media/video/hero-runway.mp4"
          poster="/media/video/hero-runway.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-onyx/55 via-onyx/10 to-onyx/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-onyx/60 via-transparent to-transparent" />

      <motion.div style={{ opacity: fade }} className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-14 md:px-10 md:pb-20">
        <motion.p className="eyebrow text-champagne" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1.2 }}>
          {site.handle} · {site.location}
        </motion.p>
        <h1 className="display mt-4 overflow-hidden text-[clamp(5.5rem,22vw,20rem)] tracking-[0.04em]" aria-label="Lesley">
          {"LESLEY".split("").map((c, i) => (
            <motion.span key={i} aria-hidden className="inline-block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ delay: 0.15 + i * 0.07, duration: 1.3, ease }}>
              {c}
            </motion.span>
          ))}
        </h1>
        <div className="mt-2 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1.1, ease }}>
            <p className="display text-2xl italic md:text-4xl">{site.tagline}</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75 md:text-base">{site.description}</p>
          </motion.div>
          <motion.div className="flex flex-wrap gap-3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1.1, ease }}>
            <Link href="/portfolio" className="btn bg-ivory text-onyx border-ivory hover:bg-champagne hover:border-champagne">Explore My Portfolio</Link>
            <Link href="/contact" className="btn btn-light">Let&apos;s Collaborate</Link>
          </motion.div>
        </div>
      </motion.div>
      <div className="eyebrow absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 origin-right text-ivory/60 md:block md:right-10">
        Runway debut · Art Basel 2026
      </div>
    </section>
  );
}
