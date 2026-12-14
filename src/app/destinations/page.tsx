import { JsonLd } from "@/components/JsonLd";
import { CtaBand, DestinationCard, PageHero } from "@/components/ui";
import { webPage } from "@/lib/jsonld";
import { getDestinations } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { abs } from "@/lib/site";

export const revalidate = 300;

export const metadata = pageMeta({
  title: "Flight Destinations from Nigeria",
  description: "Browse popular flight and travel destinations from Kano, Abuja and Lagos: Jeddah, Dubai, Doha, Istanbul, London, Accra and more.",
  path: "/destinations",
});

export default async function DestinationsPage() {
  const destinations = await getDestinations();
  const regions = Array.from(new Set(destinations.map((d) => d.region || "Other")));
  return (
    <>
      <JsonLd
        data={[
          webPage("CollectionPage", "Flight destinations", "/destinations", "Destinations served by DFD Travels & Tours"),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Destinations",
            itemListElement: destinations.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/destinations/${d.slug}`), name: `${d.city}, ${d.country}` })),
          },
        ]}
      />
      <PageHero eyebrow="Destinations" title="Fly anywhere with confidence" intro="Pick a destination to see what we can arrange, then search live routes from Nigeria." crumbs={[{ name: "Destinations", path: "/destinations" }]} />
      <div className="container-x mt-16 space-y-16">
        {regions.map((r) => (
          <section key={r} aria-labelledby={`r-${r}`}>
            <h2 id={`r-${r}`} className="mb-6 text-2xl font-semibold">{r}</h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {destinations.filter((d) => (d.region || "Other") === r).map((d, i) => <DestinationCard key={d.id} d={d} i={i} />)}
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
