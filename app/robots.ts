import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/inbox", "/api/", "/signin-with-chatgpt"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/inbox", "/api/", "/signin-with-chatgpt"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
