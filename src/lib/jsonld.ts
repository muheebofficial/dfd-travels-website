import { abs, site } from "./site";
import type { Destination, Post, Service } from "./db";

type Json = Record<string, unknown>;

const logo = () => abs("/brand/logo-512.png");

export function travelAgency(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": abs("/#organization"),
    name: site.name,
    alternateName: site.shortName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: { "@type": "ImageObject", url: logo(), width: 512, height: 512 },
    image: abs("/og-default.jpg"),
    telephone: site.phone,
    email: site.email,
    priceRange: "₦₦",
    founder: { "@type": "Person", name: `${site.ceo} (${site.ceoAlias})`, jobTitle: "Chief Executive Officer" },
    areaServed: [{ "@type": "Country", name: "Nigeria" }, { "@type": "Place", name: "Worldwide" }],
    sameAs: [site.instagram],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "customer service",
        areaServed: "NG",
        availableLanguage: ["English", "Hausa"],
      },
    ],
    department: site.offices.map((o) => ({
      "@type": "TravelAgency",
      name: `${site.shortName}, ${o.name}`,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: o.street,
        addressLocality: o.locality,
        addressRegion: o.region,
        addressCountry: o.country,
      },
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.offices[0].street,
      addressLocality: site.offices[0].locality,
      addressRegion: site.offices[0].region,
      addressCountry: "NG",
    },
  };
}

export function website(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    url: site.url,
    name: site.name,
    publisher: { "@id": abs("/#organization") },
    inLanguage: "en-NG",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${site.url}/blog?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function webPage(type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage", name: string, path: string, description: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": abs(`${path}#webpage`),
    url: abs(path),
    name,
    description,
    isPartOf: { "@id": abs("/#website") },
    about: { "@id": abs("/#organization") },
    inLanguage: "en-NG",
  };
}

export function faqPage(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(s: Service): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`/services/${s.slug}#service`),
    name: s.title,
    description: s.summary,
    url: abs(`/services/${s.slug}`),
    serviceType: s.title,
    provider: { "@id": abs("/#organization") },
    areaServed: { "@type": "Country", name: "Nigeria" },
  };
}

export function serviceList(items: Service[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.shortName} services`,
    itemListElement: items.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(`/services/${s.slug}`),
      name: s.title,
    })),
  };
}

export function destinationSchema(d: Destination): Json {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: `${d.city}, ${d.country}`,
    description: d.summary,
    url: abs(`/destinations/${d.slug}`),
    containedInPlace: { "@type": "Country", name: d.country },
    touristType: d.tag || undefined,
  };
}

export function blogPosting(p: Post): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": abs(`/blog/${p.slug}#article`),
    mainEntityOfPage: abs(`/blog/${p.slug}`),
    headline: p.title,
    description: p.excerpt,
    image: [p.cover || abs("/og-default.jpg")],
    datePublished: p.published_at || p.created_at,
    dateModified: p.updated_at,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@id": abs("/#organization") },
    inLanguage: "en-NG",
  };
}

export function blogIndex(posts: Post[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.shortName} travel blog`,
    url: abs("/blog"),
    publisher: { "@id": abs("/#organization") },
    blogPost: posts.slice(0, 10).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`) })),
  };
}
