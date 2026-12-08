import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/app/", "/field/", "/login/", "/developers/", "/status/", "/styleguide/"],
    },
    sitemap: "https://deftpowersolutions.com/sitemap.xml",
  };
}
