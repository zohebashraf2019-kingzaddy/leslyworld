import { NextResponse } from "next/server";
import { brands } from "@/lib/content";

/**
 * Affiliate click tracking. Logs the click (visible in Vercel logs / analytics)
 * and redirects to Lesley's original link exactly as provided, so referral
 * identifiers are never modified or removed.
 */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = brands.find((b) => b.slug === slug && b.url);
  if (!brand?.url) return NextResponse.redirect(new URL("/shop", req.url));
  console.log(JSON.stringify({ event: "affiliate_click", slug, at: new Date().toISOString(), ref: req.headers.get("referer") || "" }));
  const res = NextResponse.redirect(brand.url, 307);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex");
  return res;
}
