"use client";
import type { ReactNode } from "react";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

/**
 * Outbound affiliate link. Goes through /go/[slug], which records the click and
 * redirects to Lesley's original URL exactly as written (referral IDs untouched).
 */
export function ShopLink({ slug, children, className, item }: { slug: string; children: ReactNode; className?: string; item?: string }) {
  return (
    <a
      href={`/go/${slug}`}
      target="_blank"
      rel="sponsored noopener"
      className={className}
      onClick={() => window.gtag?.("event", "affiliate_click", { brand: slug, item: item ?? "" })}
    >
      {children}
    </a>
  );
}
