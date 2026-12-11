import type { MetadataRoute } from "next";
import { brands, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/portfolio", "/collaborations", "/shop", "/social", "/media-kit", "/contact", "/privacy", "/affiliate-disclosure"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), priority: p === "" ? 1 : 0.7 })),
    ...brands.map((b) => ({ url: `${site.url}/collaborations/${b.slug}`, lastModified: new Date(), priority: 0.5 })),
  ];
}
