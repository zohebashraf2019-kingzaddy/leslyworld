import Link from "next/link";
import { site } from "@/lib/content";
import { InstagramIcon, TikTokIcon } from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-onyx text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 pb-10 md:px-10">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo size={6.5} className="!items-start [&>span:first-child]:!pl-0 [&>span:last-child]:!pl-[0.2em]" />
            <p className="eyebrow mt-4 text-champagne">{site.footerTagline}</p>
            <div className="mt-8 flex gap-3">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Lesley on Instagram" className="grid h-11 w-11 place-items-center border border-ivory/25 transition hover:border-champagne hover:text-champagne">
                <InstagramIcon />
              </a>
              <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Lesley on TikTok" className="grid h-11 w-11 place-items-center border border-ivory/25 transition hover:border-champagne hover:text-champagne">
                <TikTokIcon />
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-4 text-sm">
            <p className="eyebrow text-ivory/50">Explore</p>
            <Link className="link-underline w-fit" href="/shop">Shop My Favorites</Link>
            <Link className="link-underline w-fit" href="/portfolio">Modeling Portfolio</Link>
            <Link className="link-underline w-fit" href="/collaborations">Brand Collaborations</Link>
            <Link className="link-underline w-fit" href="/media-kit">Media Kit</Link>
            <Link className="link-underline w-fit" href="/contact">Work With Me</Link>
          </nav>
          <div className="flex flex-col gap-4 text-sm">
            <p className="eyebrow text-ivory/50">Legal</p>
            <Link className="link-underline w-fit" href="/privacy">Privacy Policy</Link>
            <Link className="link-underline w-fit" href="/affiliate-disclosure">Affiliate Disclosure</Link>
            <p className="mt-6 max-w-xs text-xs leading-relaxed text-ivory/50">
              Some links on this site are affiliate links. I may earn a commission or rewards on qualifying purchases.
            </p>
          </div>
        </div>
        <div className="hairline mt-20" />
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-ivory/50 md:flex-row">
          <p>© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a href={site.credit.url} target="_blank" rel="noopener" className="text-ivory/80 hover:text-champagne">
              {site.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
