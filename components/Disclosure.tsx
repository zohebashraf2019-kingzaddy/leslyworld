import Link from "next/link";
import { disclosure } from "@/lib/content";

export function Disclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`border-l-2 border-champagne pl-4 text-xs leading-relaxed text-onyx/60 ${className}`}>
      <span className="eyebrow mr-2 !text-[0.56rem] text-onyx">Disclosure</span>
      {disclosure} <Link href="/affiliate-disclosure" className="underline underline-offset-2">Learn more</Link>.
    </p>
  );
}
