import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Lesley | Model & Content Creator", template: "%s | Lesley" },
  description: `${site.fullName} (${site.handle}) — model and fashion, beauty & lifestyle creator based in ${site.location}. ${site.description}`,
  keywords: ["Lesley Izquierdo", "lesley_left", "model", "Miami model", "South Florida model", "content creator", "fashion", "beauty", "lifestyle", "UGC creator"],
  openGraph: {
    type: "website",
    siteName: "Lesley",
    title: "Lesley | Model. Creator. Individuality.",
    description: site.description,
    images: [{ url: "/media/photos/green-tile-editorial.jpg", width: 884, height: 1270, alt: "Lesley" }],
  },
  twitter: { card: "summary_large_image", title: "Lesley | Model. Creator. Individuality.", description: site.description, images: ["/media/photos/green-tile-editorial.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#101010" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.handle,
  jobTitle: "Model & Content Creator",
  address: { "@type": "PostalAddress", addressRegion: "FL", addressCountry: "US" },
  url: site.url,
  sameAs: [site.socials.instagram, site.socials.tiktok],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-onyx focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
