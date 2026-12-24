import type { MetadataRoute } from "next";
import { products, collections } from "@/data/catalogue";
import { siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/shop",
    "/bulk-orders",
    "/about",
    "/contact",
    "/faq",
    ...collections.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
  ].map((path) => ({
    url: siteUrl + path,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : path === "/shop" ? 0.9 : 0.7,
  }));
}
