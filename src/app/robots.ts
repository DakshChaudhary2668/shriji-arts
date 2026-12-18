import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/account/",
        "/checkout",
        "/cart",
        "/order/",
        "/search",
        "/login",
        "/register",
        "/forgot-password",
        "/track-order",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
