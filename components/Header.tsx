"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          overHero ? "text-ivory" : "bg-ivory/90 text-onyx backdrop-blur-md shadow-[0_1px_0_rgba(16,16,16,0.08)]"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-10">
          <Link href="/" className="display text-2xl tracking-[0.32em] md:text-[1.7rem]" aria-label="Lesley, home">
            LESLEY
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
            {nav.slice(1).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`eyebrow link-underline !text-[0.62rem] ${pathname.startsWith(n.href) ? "text-champagne" : ""}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className={`btn hidden !px-5 !py-3 sm:inline-flex ${overHero ? "btn-light" : "btn-solid"}`}>
              Work With Me
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span className="h-px w-7 bg-current" />
              <span className="h-px w-5 self-end bg-current mr-2" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-onyx text-ivory"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-20 items-center justify-between px-5 md:px-10">
              <span className="display text-2xl tracking-[0.32em]">LESLEY</span>
              <button onClick={() => setOpen(false)} className="eyebrow h-11 px-2" aria-label="Close menu">
                Close
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-6 md:px-16" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05 }}>
                  <Link href={n.href} className="display block text-[clamp(2.2rem,8vw,4.5rem)] hover:text-blush">
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex items-center justify-between border-t border-ivory/15 px-6 py-6 md:px-16">
              <div className="eyebrow flex gap-6">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
              </div>
              <Link href="/contact" className="eyebrow text-champagne">Work With Me →</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
