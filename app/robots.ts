import type { MetadataRoute } from "next";

import { absoluteUrl, IS_VERCEL_PREVIEW, SITE_URL } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  if (IS_VERCEL_PREVIEW) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
