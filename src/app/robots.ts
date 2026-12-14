import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/account", "/api/", "/flights/book", "/login", "/register"] }],
    sitemap: abs("/sitemap.xml"),
    host: abs("/"),
  };
}
