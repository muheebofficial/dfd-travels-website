import type { MetadataRoute } from "next";
import { getDestinations, getPosts, getServices } from "@/lib/queries";
import { abs } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, destinations, posts] = await Promise.all([getServices(), getDestinations(), getPosts(500)]);
  const now = new Date();
  const fixed = [
    ["/", 1, "weekly"], ["/about", 0.7, "monthly"], ["/services", 0.9, "weekly"], ["/flights", 0.8, "weekly"],
    ["/destinations", 0.8, "weekly"], ["/blog", 0.8, "daily"], ["/contact", 0.7, "monthly"],
  ] as const;
  return [
    ...fixed.map(([p, priority, changeFrequency]) => ({ url: abs(p), lastModified: now, changeFrequency, priority })),
    ...services.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...destinations.map((d) => ({ url: abs(`/destinations/${d.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...posts.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: new Date(p.updated_at.replace(" ", "T") + "Z"), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
