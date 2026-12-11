import type { Metadata } from "next";
import { disclosure } from "@/lib/content";

export const metadata: Metadata = { title: "Affiliate Disclosure", alternates: { canonical: "/affiliate-disclosure" } };

export default function AffiliateDisclosure() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-28 md:pt-44">
      <p className="eyebrow text-champagne-deep">Legal</p>
      <h1 className="display mt-5 text-6xl md:text-7xl">Affiliate Disclosure</h1>
      <div className="mt-12 space-y-6 leading-relaxed text-onyx/75">
        <p className="display text-2xl leading-snug text-onyx">{disclosure}</p>
        <p>This website contains links to products and brands. Some are affiliate or creator-program links, which means I may receive a commission, store credit or other rewards when you buy through them, at no extra cost to you.</p>
        <p>Each brand on this site is labeled with the type of relationship: creator program, affiliate link, storefront, product recommendation, runway show or appearance. A link does not mean a brand has sponsored this website unless that is clearly stated.</p>
        <p>If I participate in the Amazon Associates program: as an Amazon Associate I earn from qualifying purchases.</p>
        <p>Product descriptions come from the brands. I do not make medical or health claims about any product. Please consult a qualified professional before using wellness, supplement or skincare devices.</p>
        <p>Prices, availability and promotions are set by each retailer and may change.</p>
        <p>This disclosure follows the U.S. Federal Trade Commission&apos;s guidance on endorsements and testimonials.</p>
      </div>
    </article>
  );
}
