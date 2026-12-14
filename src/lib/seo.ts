import type { Metadata } from "next";
import { abs, site } from "./site";

export function pageMeta(o: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const image = o.image ? (o.image.startsWith("http") ? o.image : abs(o.image)) : abs("/og-default.jpg");
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: abs(o.path) },
    robots: o.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: o.type || "website",
      url: abs(o.path),
      title: o.title,
      description: o.description,
      siteName: site.name,
      locale: "en_NG",
      images: [{ url: image, width: 1200, height: 630, alt: o.title }],
      ...(o.type === "article" ? { publishedTime: o.publishedTime, modifiedTime: o.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image] },
  };
}
