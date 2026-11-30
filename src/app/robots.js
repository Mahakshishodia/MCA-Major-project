import { siteConfig } from "@/lib/site";

const baseUrl = siteConfig.url.replace(/\/$/, "");

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin-panel", "/api/admin", "/api/n8n"]
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
